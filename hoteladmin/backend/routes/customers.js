const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// get
router.get('/', async (req, res) => {
  const { sortField = 'customer_name', sortOrder = 'asc', search = '' } = req.query;

  const allowedSortFields = ['customer_id', 'customer_name'];
  const allowedSortOrders = ['asc', 'desc'];

  const field = allowedSortFields.includes(sortField) ? sortField : 'customer_name';
  const order = allowedSortOrders.includes(sortOrder.toLowerCase()) ? sortOrder.toUpperCase() : 'ASC';

  try {
    const searchQuery = `%${search}%`;

    const [rows] = await pool.query(
      `SELECT customer_id, customer_name, email, phone, DATE_FORMAT(registered_date, '%Y-%m-%d') as registered_date
       FROM customers
       WHERE customer_name LIKE ? OR email LIKE ?
       ORDER BY ${field} ${order}`,
      [searchQuery, searchQuery]
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// add
router.post('/', async (req, res) => {
  const { name, email, phone, date } = req.body;

  if (!name || !email || !phone || !date) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    await pool.query(
      `INSERT INTO customers (customer_name, email, phone, registered_date)
       VALUES (?, ?, ?, ?)`,
      [name, email, phone, date]
    );

    res.status(201).json({ message: 'Customer added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add customer' });
  }
});

// update
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, date } = req.body;

  if (!name || !email || !phone || !date) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const [result] = await pool.query(
      `UPDATE customers
       SET customer_name = ?, email = ?, phone = ?, registered_date = ?
       WHERE customer_id = ?`,
      [name, email, phone, date, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ message: 'Customer updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update customer' });
  }
});

// delete
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query(
      `DELETE FROM customers WHERE customer_id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({ message: 'Customer deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

module.exports = router;
