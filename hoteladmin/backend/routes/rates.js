const express = require('express');
const router = express.Router();
const pool = require('../config/db');


router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id, 
        room_type, 
        deal, 
        cancellation_policy, 
        deal_price, 
        rate, 
        availability 
      FROM rates
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching rates:', error);
    res.status(500).json({ error: 'Failed to fetch rates' });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { room_type, deal, cancellation_policy, deal_price, rate } = req.body;

  if (!room_type || !deal || !cancellation_policy || !deal_price || !rate) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    await pool.query(
      `UPDATE rates SET 
        room_type = ?, 
        deal = ?, 
        cancellation_policy = ?, 
        deal_price = ?, 
        rate = ?
      WHERE id = ?`,
      [room_type, deal, cancellation_policy, deal_price, rate, id]
    );
    res.json({ message: 'Rate updated successfully' });
  } catch (error) {
    console.error('Error updating rate:', error);
    res.status(500).json({ error: 'Failed to update rate' });
  }
});

module.exports = router;
