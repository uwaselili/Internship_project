const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');
const { verifyToken } = require('./auth');

// Get all students
router.get('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const pool = getPool();
    const [students] = await pool.query('SELECT id, name, email, phone, course, internship_status, created_at FROM users WHERE role = "student" ORDER BY created_at DESC');
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific student
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const pool = getPool();
    const [students] = await pool.query('SELECT id, name, email, phone, course, internship_status, created_at FROM users WHERE id = ? AND role = "student"', [req.params.id]);
    if (students.length === 0) return res.status(404).json({ error: 'Student not found' });
    res.json(students[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update student (Admin or self)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const { name, phone, course, internship_status } = req.body;
    const pool = getPool();
    
    // Build dynamic query depending on what's provided
    let updateFields = [];
    let values = [];
    if (name) { updateFields.push('name = ?'); values.push(name); }
    if (phone) { updateFields.push('phone = ?'); values.push(phone); }
    if (course) { updateFields.push('course = ?'); values.push(course); }
    if (internship_status && req.user.role === 'admin') { 
      updateFields.push('internship_status = ?'); values.push(internship_status); 
    }
    
    if (updateFields.length === 0) return res.json({ message: 'No changes provided' });

    values.push(req.params.id);
    await pool.query(`UPDATE users SET ${updateFields.join(', ')} WHERE id = ? AND role = "student"`, values);
    
    res.json({ message: 'Student updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete student
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const pool = getPool();
    await pool.query('DELETE FROM users WHERE id = ? AND role = "student"', [req.params.id]);
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
