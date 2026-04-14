const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');
const { verifyToken } = require('./auth');

// Get all reports (Admin) or own reports (Student)
router.get('/', verifyToken, async (req, res) => {
  try {
    const pool = getPool();
    let query = `
      SELECT r.*, u.name as student_name 
      FROM reports r 
      JOIN users u ON r.student_id = u.id 
    `;
    let values = [];
    
    if (req.user.role !== 'admin') {
      query += ` WHERE r.student_id = ? `;
      values.push(req.user.id);
    }
    query += ` ORDER BY r.submitted_at DESC`;
    
    const [reports] = await pool.query(query, values);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit a new report (Student only)
router.post('/', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'student') return res.status(403).json({ error: 'Only students can submit reports' });
    
    const { week_title, description } = req.body;
    const pool = getPool();
    
    await pool.query(
      'INSERT INTO reports (student_id, week_title, description) VALUES (?, ?, ?)',
      [req.user.id, week_title, description]
    );
    
    res.status(201).json({ message: 'Report submitted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve or reject a report (Admin only)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    
    const { status } = req.body; // 'approved' or 'rejected'
    if (!['approved', 'rejected', 'pending'].includes(status)) {
       return res.status(400).json({ error: 'Invalid status' });
    }

    const pool = getPool();
    await pool.query('UPDATE reports SET status = ? WHERE id = ?', [status, req.params.id]);
    
    res.json({ message: `Report marked as ${status}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
