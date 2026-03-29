const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Verify Aadhaar
router.post('/verify-aadhaar', async (req, res) => {
  try {
    const { aadhaar_no } = req.body;

    const result = await pool.query(
      'SELECT * FROM voters WHERE aadhaar_no = $1',
      [aadhaar_no]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Aadhaar not found' });
    }

    const voter = result.rows[0];

    if (voter.has_voted) {
      return res.status(400).json({ message: 'Already voted' });
    }

    res.json({
      name: voter.name,
      dob: voter.dob,
      constituency_id: voter.constituency_id,
      epic_no: voter.epic_no
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify Voter ID
router.post('/verify-epic', async (req, res) => {
  try {
    const { aadhaar_no, epic_no } = req.body;

    const result = await pool.query(
      'SELECT * FROM voters WHERE aadhaar_no = $1 AND epic_no = $2',
      [aadhaar_no, epic_no]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Voter ID does not match' });
    }

    res.json({ message: 'Voter ID verified' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Generate OTP
router.post('/generate-otp', async (req, res) => {
  try {
    const { aadhaar_no } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires_at = new Date(Date.now() + 5 * 60 * 1000);

    await pool.query(
      'INSERT INTO otp_sessions (aadhaar_no, otp_code, expires_at) VALUES ($1, $2, $3)',
      [aadhaar_no, otp, expires_at]
    );

    res.json({ otp, message: 'OTP generated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { aadhaar_no, otp_code } = req.body;

    const result = await pool.query(
      'SELECT * FROM otp_sessions WHERE aadhaar_no = $1 AND otp_code = $2 AND used = FALSE AND expires_at > NOW() ORDER BY id DESC LIMIT 1',
      [aadhaar_no, otp_code]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    await pool.query(
      'UPDATE otp_sessions SET used = TRUE WHERE id = $1',
      [result.rows[0].id]
    );

    res.json({ message: 'OTP verified' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get voter profile by aadhaar
router.get('/profile/:aadhaar_no', async (req, res) => {
  try {
    const { aadhaar_no } = req.params;

    const voterResult = await pool.query(
      `SELECT v.name, v.aadhaar_no, v.epic_no, v.dob, v.has_voted,
       c.name as constituency
       FROM voters v
       JOIN constituencies c ON v.constituency_id = c.id
       WHERE v.aadhaar_no = $1`,
      [aadhaar_no]
    );

    if (voterResult.rows.length === 0) {
      return res.status(404).json({ message: 'Voter not found' });
    }

    const voter = voterResult.rows[0];

    // Get vote reference ID if voted
    let ref_id = null;
    if (voter.has_voted) {
      const voteResult = await pool.query(
        'SELECT ref_id, timestamp FROM votes WHERE voter_aadhaar = $1',
        [aadhaar_no]
      );
      if (voteResult.rows.length > 0) {
        ref_id = voteResult.rows[0].ref_id;
        voter.voted_at = voteResult.rows[0].timestamp;
      }
    }

    res.json({ ...voter, ref_id });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;