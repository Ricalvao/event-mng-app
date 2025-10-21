const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all members
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM members');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching members');
  }
});

// GET member by ID
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).send('Invalid ID');

  try {
    const result = await pool.query('SELECT * FROM members WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).send('Member not found');
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching member:', err.message);
    res.status(500).send('Internal server error');
  }
});

module.exports = router;
