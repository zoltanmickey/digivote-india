const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');

// Middleware to verify admin token
const verifyToken = (req, res, next) => {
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

// Get all voters
router.get('/voters', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT v.name, v.aadhaar_no, v.epic_no, v.has_voted, c.name as constituency
       FROM voters v
       JOIN constituencies c ON v.constituency_id = c.id
       ORDER BY v.name`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all votes log
router.get('/logs', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT v.ref_id, v.timestamp, vt.name as voter_name,
       c.name as candidate_name, c.party
       FROM votes v
       JOIN voters vt ON v.voter_aadhaar = vt.aadhaar_no
       JOIN candidates c ON v.candidate_id = c.id
       ORDER BY v.timestamp DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get dashboard stats
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const totalVoters = await pool.query('SELECT COUNT(*) FROM voters');
    const totalVoted = await pool.query('SELECT COUNT(*) FROM voters WHERE has_voted = TRUE');
    const totalCandidates = await pool.query('SELECT COUNT(*) FROM candidates');
    const totalVotes = await pool.query('SELECT COUNT(*) FROM votes');

    res.json({
      total_voters: totalVoters.rows[0].count,
      total_voted: totalVoted.rows[0].count,
      total_candidates: totalCandidates.rows[0].count,
      total_votes: totalVotes.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Reset all votes
router.post('/reset', verifyToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM votes');
    await pool.query('UPDATE voters SET has_voted = FALSE');
    res.json({ message: 'Election reset successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;