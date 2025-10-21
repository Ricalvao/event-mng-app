const express = require('express');
const router = express.Router();
const pool = require('../db'); // This points to src/db.js in the same project

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT 1');
    if (result.rowCount === 1) {
      res.status(200).send('Member service healthy and connected to DB');
    } else {
      res.status(500).send('Member service up but DB check failed');
    }
  } catch (err) {
    console.error('Database error:', err.message);
    res.status(500).send('Member service up but cannot connect to DB');
  }
});

module.exports = router;
