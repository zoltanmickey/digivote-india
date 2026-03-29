const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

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

// Get all schedule events — public
router.get('/all', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM election_schedule ORDER BY event_date ASC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create schedule event — admin only
router.post('/create', verifyAdmin, async (req, res) => {
  try {
    const { title, description, event_date, event_time, phase, status } = req.body;

    if (!title || !event_date) {
      return res.status(400).json({ message: 'Title and date are required' });
    }

    const result = await pool.query(
      `INSERT INTO election_schedule 
       (title, description, event_date, event_time, phase, status) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [title, description, event_date, event_time, phase, status || 'upcoming']
    );

    res.json({ message: 'Event created', event: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update schedule event status — admin only
router.put('/update/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await pool.query(
      'UPDATE election_schedule SET status = $1 WHERE id = $2',
      [status, id]
    );

    res.json({ message: 'Event updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete schedule event — admin only
router.delete('/delete/:id', verifyAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM election_schedule WHERE id = $1', [id]);
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;