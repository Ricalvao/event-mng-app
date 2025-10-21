const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all events (ordered by start_timestamp)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY start_timestamp ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching events:', err.message);
    res.status(500).send('Failed to fetch events');
  }
});

// CREATE a new event
router.post('/', async (req, res) => {
  const { name, description, start_timestamp, end_timestamp, location, type, all_day } = req.body;

  if (!name || !start_timestamp || !type) {
    return res.status(400).send('Name, start_timestamp, and type are required');
  }

  try {
    const result = await pool.query(
      `INSERT INTO events (name, description, start_timestamp, end_timestamp, location, type, all_day)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        name,
        description || '',
        start_timestamp,
        end_timestamp === '' ? null : end_timestamp,
        location || '',
        type,
        all_day ?? false
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating event:', err.message);
    res.status(500).send('Failed to create event');
  }
});

// DELETE event by ID
router.delete('/:id', async (req, res) => {
  const eventId = parseInt(req.params.id);
  if (isNaN(eventId)) return res.status(400).send('Invalid event ID');

  try {
    const result = await pool.query(
      'DELETE FROM events WHERE id = $1 RETURNING *',
      [eventId]
    );

    if (result.rowCount === 0) {
      return res.status(404).send('Event not found');
    }

    res.json({ message: 'Event deleted', event: result.rows[0] });
  } catch (err) {
    console.error('Error deleting event:', err.message);
    res.status(500).send('Failed to delete event');
  }
});

module.exports = router;
