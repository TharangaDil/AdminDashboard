const express = require('express');
const router = express.Router();
const pool = require('../config/db');

router.get('/', async (req, res) => {
  try {
  
    const [rows] = await pool.query('SELECT room_number, bed_type, floor, facility FROM rooms');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching rooms:', err);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});


router.post('/', async (req, res) => {
  const { room_number, bed_type, floor, facility } = req.body;

  if (!room_number || !bed_type || !floor) {
    return res.status(400).json({ error: 'room_number, bed_type, and floor are required' });
  }

  try {
  
    await pool.query(
      'INSERT INTO rooms (room_number, bed_type, floor, facility) VALUES (?, ?, ?, ?)',
      [room_number, bed_type, floor, facility || '']
    );
    res.status(201).json({ message: 'Room added successfully' });
  } catch (err) {
    console.error('Error adding room:', err);
    res.status(500).json({ error: 'Failed to add room' });
  }
});

module.exports = router;
