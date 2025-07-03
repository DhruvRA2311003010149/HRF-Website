const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

// GET all events, sorted by upcoming date
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// POST a new event
router.post('/', async (req, res) => {
  const { title, date, description } = req.body;
  try {
    const newEvent = new Event({ title, date, description });
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create event' });
  }
});

module.exports = router;
