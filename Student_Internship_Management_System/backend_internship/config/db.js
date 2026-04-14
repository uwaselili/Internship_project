const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
};

let pool;

async function initDB() {
  try {
    // Connect without database to create it if it doesn't exist
    const connection = await mysql.createConnection(dbConfig);
    const dbName = process.env.DB_NAME || 'internshipDB';
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    await connection.end();

    // Now connect with the database
    pool = mysql.createPool({
      ...dbConfig,
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log(`Connected to MySQL Database: ${dbName}`);

    // Create tables
    await createTables();
    await createDefaultAdmin();

    return pool;
  } catch (error) {
    console.error('MySQL Error:', error.message);
    process.exit(1);
  }
}

async function createTables() {
  const usersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'student') DEFAULT 'student',
      phone VARCHAR(50),
      course VARCHAR(100),
      internship_status ENUM('Not Assigned', 'Assigned', 'Ongoing', 'Completed') DEFAULT 'Not Assigned',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const internshipsTable = `
    CREATE TABLE IF NOT EXISTS internships (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id INT NOT NULL,
      company_name VARCHAR(255) NOT NULL,
      supervisor VARCHAR(255) NOT NULL,
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      status ENUM('ongoing', 'completed') DEFAULT 'ongoing',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  const reportsTable = `
    CREATE TABLE IF NOT EXISTS reports (
      id INT AUTO_INCREMENT PRIMARY KEY,
      student_id INT NOT NULL,
      week_title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
      submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  await pool.query(usersTable);
  await pool.query(internshipsTable);
  await pool.query(reportsTable);
  console.log("Database tables verified/created.");
}

async function createDefaultAdmin() {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', ['admin@internship.com']);
  if (rows.length === 0) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['System Admin', 'admin@internship.com', hashedPassword, 'admin']
    );
    console.log("Default admin created: admin@internship.com / admin123");
  }
}

const getPool = () => pool;

module.exports = { initDB, getPool };
