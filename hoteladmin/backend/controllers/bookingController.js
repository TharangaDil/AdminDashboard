const db = require('../config/db');

// Get 
exports.getBookings = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        booking_id,
        customer_Name AS customer_name,
        room_no,
        DATE_FORMAT(date, '%Y-%m-%d') AS date,
        amount,
        status
      FROM booking
    `);
    res.json(rows);
  } catch (err) {
    console.error('Get Bookings Error:', err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Add
exports.addBooking = async (req, res) => {
  const { customer_name, room_no, date, amount, status } = req.body;

  if (!customer_name || !room_no || !date || !amount || !status) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO booking (customer_Name, room_no, date, amount, status) VALUES (?, ?, ?, ?, ?)',
      [customer_name, room_no, date, amount, status]
    );

    // Optionally return the inserted booking id
    res.status(201).json({ message: 'Booking added successfully', booking_id: result.insertId });
  } catch (err) {
    console.error('Add Booking Error:', err);
    res.status(500).json({ error: 'Failed to add booking' });
  }
};

// Update
exports.updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = ['confirmed', 'cancelled', 'pending', 'Confirmed', 'Cancelled']; // adjust if needed

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  try {
    const [result] = await db.query(
      'UPDATE booking SET status = ? WHERE booking_id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ message: 'Booking status updated' });
  } catch (err) {
    console.error('Update Booking Status Error:', err);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
};

//delete
exports.deleteBooking = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query('DELETE FROM booking WHERE booking_id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ message: 'Booking deleted' });
  } catch (err) {
    console.error('Delete Booking Error:', err);
    res.status(500).json({ error: 'Failed to delete booking' });
  }
};
