const express = require('express');
const router = express.Router();
const { getPool } = require('../config/db');
const { verifyToken } = require('./auth');

router.get('/stats', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const pool = getPool();
    
    const [[{ total_students }]] = await pool.query('SELECT COUNT(*) as total_students FROM users WHERE role = "student"');
    const [[{ active_internships }]] = await pool.query('SELECT COUNT(*) as active_internships FROM internships WHERE status = "ongoing"');
    const [[{ completed_internships }]] = await pool.query('SELECT COUNT(*) as completed_internships FROM internships WHERE status = "completed"');
    
    res.json({
      total_students,
      active_internships,
      completed_internships
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
