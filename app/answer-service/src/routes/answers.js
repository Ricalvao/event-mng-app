const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET answer stats for an event
router.get('/:eventId', async (req, res) => {
  const eventId = parseInt(req.params.eventId);
  if (isNaN(eventId)) return res.status(400).send('Invalid event ID');

  try {
    const [answersResult, totalMembersResult] = await Promise.all([
      pool.query(`
        SELECT a.*, m.display_name, m.hierarchy, m.instrument, m.voice
        FROM answers a
        JOIN members m ON a.member_id = m.id
        WHERE a.event_id = $1
      `, [eventId]),

      pool.query(`
        SELECT hierarchy, voice, instrument
        FROM members
      `)
    ]);

    const answers = answersResult.rows;
    const allMembers = totalMembersResult.rows;

    const summary = {
      total: { caloiro: 0, veterano: 0, anciao: 0 },
      answered: { caloiro: 0, veterano: 0, anciao: 0 },
      instruments: {},
      voices: {},
      responses: { yes: [], no: [], eps: [], epn: [] },
    };

    // Count total members
    for (const m of allMembers) {
      const h = m.hierarchy?.toLowerCase();
      if (summary.total[h] !== undefined) summary.total[h]++;
    }

    // Process answers
    for (const a of answers) {
      const type = a.response?.toLowerCase();
      if (!summary.responses[type]) summary.responses[type] = [];
      summary.responses[type].push(a);

      const h = a.hierarchy?.toLowerCase();
      if (summary.answered[h] !== undefined) summary.answered[h]++;

      if (type === 'yes') {
        if (a.instrument) {
          summary.instruments[a.instrument] = (summary.instruments[a.instrument] || 0) + 1;
        }
        if (a.voice) {
          summary.voices[a.voice] = (summary.voices[a.voice] || 0) + 1;
        }
      }
    }

    res.json({ ...summary, answers });
  } catch (err) {
    console.error("Error in /answers/:eventId");
    console.error(err); // Full object
    res.status(500).json({ error: "Internal server error", detail: err.message });
  }
});

router.get('/user/:memberId', async (req, res) => {
  const memberId = parseInt(req.params.memberId);
  if (isNaN(memberId)) return res.status(400).send('Invalid member ID');

  try {
    const result = await pool.query(
      `SELECT a.*, e.name AS event, e.date
       FROM answers a
       JOIN events e ON a.event_id = e.id
       WHERE a.member_id = $1`,
      [memberId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching user RSVPs:', err.message);
    res.status(500).send('Failed to fetch user RSVPs');
  }
});

router.post('/', async (req, res) => {
  const { event_id, response, comment } = req.body;
  const member_id = req.user.id;
  const hierarchy = req.user.hierarchy; // caloiro, veterano, anciao

  const allowedResponses = (hierarchy === 'caloiro') ? ['yes', 'no'] : ['yes', 'no', 'epn', 'eps'];

  if (!allowedResponses.includes(response)) {
    return res.status(400).send(`Invalid response. Allowed: ${allowedResponses.join(', ')}`);
  }

  try {
    const result = await pool.query(
      `INSERT INTO answers (event_id, member_id, response, comment)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (event_id, member_id)
       DO UPDATE SET response = EXCLUDED.response, comment = EXCLUDED.comment, submitted_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [event_id, member_id, response, comment]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error submitting RSVP:', err.message);
    res.status(500).send('Failed to submit RSVP');
  }
});

router.put('/:eventId/:memberId', async (req, res) => {
  const eventId = parseInt(req.params.eventId);
  const memberId = parseInt(req.params.memberId);

  if (isNaN(eventId) || isNaN(memberId)) {
    return res.status(400).send('Invalid event or member ID');
  }

  const { response, comment } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO answers (event_id, member_id, response, comment)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (event_id, member_id)
       DO UPDATE SET response = EXCLUDED.response, comment = EXCLUDED.comment, submitted_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [eventId, memberId, response, comment]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error upserting RSVP:', err.message);
    res.status(500).send('Failed to upsert RSVP');
  }
});


router.delete('/:eventId/:memberId', async (req, res) => {
  const eventId = parseInt(req.params.eventId);
  const memberId = parseInt(req.params.memberId);

  if (isNaN(eventId) || isNaN(memberId)) {
    return res.status(400).send('Invalid event or member ID');
  }

  try {
    const result = await pool.query(
      'DELETE FROM answers WHERE event_id = $1 AND member_id = $2 RETURNING *',
      [eventId, memberId]
    );

    if (result.rowCount === 0) {
      return res.status(404).send('RSVP not found');
    }

    res.json({ message: 'RSVP deleted', deleted: result.rows[0] });
  } catch (err) {
    console.error('Error deleting RSVP:', err.message);
    res.status(500).send('Failed to delete RSVP');
  }
});

module.exports = router;
