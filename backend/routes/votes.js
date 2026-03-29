const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get candidates by constituency
router.get('/candidates/:constituency_id', async (req, res) => {
  try {
    const { constituency_id } = req.params;

    const result = await pool.query(
      'SELECT * FROM candidates WHERE constituency_id = $1',
      [constituency_id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Cast vote
router.post('/cast', async (req, res) => {
  try {
    const { aadhaar_no, candidate_id } = req.body;

    // Check if already voted
    const voterCheck = await pool.query(
      'SELECT has_voted FROM voters WHERE aadhaar_no = $1',
      [aadhaar_no]
    );

    if (voterCheck.rows[0].has_voted) {
      return res.status(400).json({ message: 'Already voted' });
    }

    // Generate ref ID
    const ref_id = 'DV' + Date.now() + Math.floor(Math.random() * 1000);

    // Insert vote
    await pool.query(
      'INSERT INTO votes (voter_aadhaar, candidate_id, ref_id) VALUES ($1, $2, $3)',
      [aadhaar_no, candidate_id, ref_id]
    );

    // Mark voter as voted
    await pool.query(
      'UPDATE voters SET has_voted = TRUE WHERE aadhaar_no = $1',
      [aadhaar_no]
    );

    res.json({ message: 'Vote cast successfully', ref_id });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get results by constituency
router.get('/results/:constituency_id', async (req, res) => {
  try {
    const { constituency_id } = req.params;

    const result = await pool.query(
      `SELECT c.name, c.party, c.symbol, COUNT(v.id) as vote_count
       FROM candidates c
       LEFT JOIN votes v ON c.id = v.candidate_id
       WHERE c.constituency_id = $1
       GROUP BY c.id, c.name, c.party, c.symbol
       ORDER BY vote_count DESC`,
      [constituency_id]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;