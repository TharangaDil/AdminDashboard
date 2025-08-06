import React, { useEffect, useState } from 'react';
import '../styles/rate.css';
import Sidebar from '../components/sidebar';

export default function RatePage() {
  const [rates, setRates] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');
  const [editingRate, setEditingRate] = useState(null); 
  const [showPopup, setShowPopup] = useState(false);

  const fetchRates = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/rates');
      let data = await res.json();

      if (sortOrder === 'asc') {
        data.sort((a, b) => a.deal_price - b.deal_price);
      } else if (sortOrder === 'desc') {
        data.sort((a, b) => b.deal_price - a.deal_price);
      }

      setRates(data);
    } catch (err) {
      console.error('Failed to fetch rates:', err);
    }
  };

  useEffect(() => {
    fetchRates();
  }, [sortOrder]);

  const handleEditClick = (rate) => {
    setEditingRate(rate);
    setShowPopup(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingRate({ ...editingRate, [name]: value });
  };

  const handleSave = async () => {
    try {
      await fetch(`http://localhost:5000/api/rates/${editingRate.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingRate),
      });
      setShowPopup(false);
      fetchRates(); 
    } catch (err) {
      console.error('Failed to update rate:', err);
    }
  };

  return (
    <div className='all'>
      <Sidebar />
      <div className="rate-container">
        <h2>Rates</h2>
        <div className="rate-actions">
          <button className="filter-btn" onClick={() => setSortOrder('asc')}>Price: Low to High</button>
          <button className="filter-btn" onClick={() => setSortOrder('desc')}>Price: High to Low</button>
        </div>

        <table className="rate-table">
          <thead>
            <tr>
              <th>Room Type</th>
              <th>Deals</th>
              <th>Cancellation Policy</th>
              <th>Deal Price</th>
              <th>Rate</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rates.length > 0 ? (
              rates.map((r) => (
                <tr key={r.id}>
                  <td>{r.room_type}</td>
                  <td>{r.deal}</td>
                  <td>{r.cancellation_policy}</td>
                  <td>${r.deal_price}</td>
                  <td>${r.rate}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEditClick(r)}>✏️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center' }}>No rates available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-form">
            <h3>Edit Rate</h3>
            <label>Room Type:
              <input type="text" name="room_type" value={editingRate.room_type} onChange={handleInputChange} />
            </label>
            <label>Deal:
              <input type="text" name="deal" value={editingRate.deal} onChange={handleInputChange} />
            </label>
            <label>Cancellation Policy:
              <input type="text" name="cancellation_policy" value={editingRate.cancellation_policy} onChange={handleInputChange} />
            </label>
            <label>Deal Price:
              <input type="number" name="deal_price" value={editingRate.deal_price} onChange={handleInputChange} />
            </label>
            <label>Rate:
              <input type="number" name="rate" value={editingRate.rate} onChange={handleInputChange} />
            </label>
            <div className="popup-actions">
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
