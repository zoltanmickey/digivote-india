const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

// Verify admin token middleware
const verifyAdmin = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Submit complaint
router.post('/submit', async (req, res) => {
  try {
    const { user_name, user_email, subject, message } = req.body;

    if (!user_name || !user_email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const complaint_id = 'CMP' + Date.now().toString().slice(-6);

    await pool.query(
      `INSERT INTO complaints 
       (complaint_id, user_name, user_email, subject, message) 
       VALUES ($1, $2, $3, $4, $5)`,
      [complaint_id, user_name, user_email, subject, message]
    );

    res.json({ message: 'Complaint submitted successfully', complaint_id });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Check complaint status by complaint_id
router.get('/status/:complaint_id', async (req, res) => {
  try {
    const { complaint_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM complaints WHERE complaint_id = $1',
      [complaint_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const c = result.rows[0];
    res.json({
      complaint_id: c.complaint_id,
      subject: c.subject,
      message: c.message,
      status: c.status,
      admin_reply: c.admin_reply,
      created_at: c.created_at,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all complaints — admin only
router.get('/all', verifyAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM complaints ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update complaint status and reply — admin only
router.put('/update/:complaint_id', verifyAdmin, async (req, res) => {
  try {
    const { complaint_id } = req.params;
    const { status, admin_reply } = req.body;

    await pool.query(
      `UPDATE complaints SET status = $1, admin_reply = $2 
       WHERE complaint_id = $3`,
      [status, admin_reply, complaint_id]
    );

    res.json({ message: 'Complaint updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;