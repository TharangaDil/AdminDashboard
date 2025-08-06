import React, { useEffect, useState } from 'react';
import '../styles/booking.css';
import Sidebar from '../components/sidebar';
import axios from 'axios';

export default function BookingPage() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    customer_name: '',
    room_no: '',
    date: '',
    amount: ''
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/bookings');
      setBookings(res.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const updateBookingStatus = async (id, status) => {
    const actionText = status === 'confirmed' ? 'accept' : 'cancel';
    const confirmMsg = `Are you sure you want to ${actionText} this booking?`;

    if (!window.confirm(confirmMsg)) return;

    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status });
      fetchBookings();
    } catch (error) {
      console.error(`Failed to update booking status to ${status}:`, error);
    }
  };

  const handleAddBooking = async (e) => {
    e.preventDefault();

    if (!formData.customer_name || !formData.room_no || !formData.date || !formData.amount) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/bookings', {
        ...formData,
        status: 'Confirmed' 
      });

      setShowPopup(false);
      setFormData({ customer_name: '', room_no: '', date: '', amount: '' });
      fetchBookings();
    } catch (error) {
      console.error('Error adding booking:', error);
    }
  };

  return (
    <div className="all">
      <Sidebar />
      <div className="booking-container">
        <h2>Bookings</h2>
        <div className="booking-top-bar">
          <input
            type="text"
            placeholder="Search by customer or room..."
            className="searchbox"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
        </div>
      <button className="addbtn" onClick={() => setShowPopup(true)}>
            New Booking
          </button>
        <table className="booking-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer Name</th>
              <th>Room No</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings
              .filter(
                (b) =>
                  b.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  b.room_no.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((b) => (
                <tr key={b.booking_id}>
                  <td>{b.booking_id}</td>
                  <td>{b.customer_name}</td>
                  <td>{b.room_no}</td>
                  <td>{b.date}</td>
                  <td>${b.amount}</td>
                  <td>
                    <span className={`status ${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => updateBookingStatus(b.booking_id, 'confirmed')} className='acceptbtn'>Accept</button>
                    <button onClick={() => updateBookingStatus(b.booking_id, 'cancelled')} className='cancelbtn'>Cancel</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Add New Booking</h3>
            <form onSubmit={handleAddBooking}>
              <label>
                Customer Name:
                <input
                  type="text"
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  required
                />
              </label>

              <label>
                Room Number:
                <input
                  type="text"
                  value={formData.room_no}
                  onChange={(e) => setFormData({ ...formData, room_no: e.target.value })}
                  required
                />
              </label>

              <label>
                Date:
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </label>

              <label>
                Amount ($):
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </label>

              <div className="form-buttons">
                <button type="submit">Add Booking</button>
                <button type="button" onClick={() => setShowPopup(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
