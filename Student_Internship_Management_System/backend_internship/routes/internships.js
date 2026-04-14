const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');
const { verifyToken } = require('./auth');

// Get all internships (Admin)
router.get('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const pool = getPool();
    const [internships] = await pool.query(`
      SELECT i.*, u.name as student_name 
      FROM internships i 
      JOIN users u ON i.student_id = u.id 
      ORDER BY i.created_at DESC
    `);
    res.json(internships);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get internships for a specific student (Admin or self)
router.get('/student/:id', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const pool = getPool();
    const [internships] = await pool.query(`
      SELECT i.*, u.name as student_name 
      FROM internships i 
      JOIN users u ON i.student_id = u.id 
      WHERE i.student_id = ?
      ORDER BY i.created_at DESC
    `, [req.params.id]);
    res.json(internships);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Assign student to an internship (Admin only)
router.post('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const { student_id, company_name, supervisor, start_date, end_date } = req.body;
    const pool = getPool();
    
    // Check if student exists
    const [users] = await pool.query('SELECT * FROM users WHERE id = ? AND role = "student"', [student_id]);
    if (users.length === 0) return res.status(404).json({ error: 'Student not found' });
    
    // Insert internship
    const [result] = await pool.query(
      'INSERT INTO internships (student_id, company_name, supervisor, start_date, end_date) VALUES (?, ?, ?, ?, ?)',
      [student_id, company_name, supervisor, start_date, end_date]
    );
    
    // Update student status to 'Ongoing'
    await pool.query('UPDATE users SET internship_status = "Ongoing" WHERE id = ?', [student_id]);
    
    res.status(201).json({ message: 'Internship assigned successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update internship status (Admin only)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const { status, company_name, supervisor } = req.body;
    const pool = getPool();
    
    let updateFields = [];
    let values = [];
    if (status) { updateFields.push('status = ?'); values.push(status); }
    if (company_name) { updateFields.push('company_name = ?'); values.push(company_name); }
    if (supervisor) { updateFields.push('supervisor = ?'); values.push(supervisor); }
    
    if (updateFields.length === 0) return res.json({ message: 'No changes' });
    
    values.push(req.params.id);
    await pool.query(`UPDATE internships SET ${updateFields.join(', ')} WHERE id = ?`, values);
    
    // If status changed to completed, update user status too
    if (status === 'completed') {
      const [internship] = await pool.query('SELECT student_id FROM internships WHERE id = ?', [req.params.id]);
      if (internship.length > 0) {
        await pool.query('UPDATE users SET internship_status = "Completed" WHERE id = ?', [internship[0].student_id]);
      }
    }
    
    res.json({ message: 'Internship updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
