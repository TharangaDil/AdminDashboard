import React, { useEffect, useState } from 'react';
import '../styles/rooms.css';
import Sidebar from '../components/sidebar';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [roomFilter, setRoomFilter] = useState('all'); 


  const [roomNumber, setRoomNumber] = useState('');
  const [bedType, setBedType] = useState('Double bed');
  const [roomFloor, setRoomFloor] = useState('Ground floor');
  const [facilities, setFacilities] = useState({
    AC: false,
    Shower: false,
    Towel: false,
    TV: false,
    Bathtub: false,
  });

  useEffect(() => {
    fetchRooms();
    fetchBookings();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/rooms');
      const data = await res.json();
      setRooms(data);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/bookings');
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    }
  };

  const roomsWithStatus = rooms.map(room => {
    const isBooked = bookings.some(b =>
      b.room_no === room.room_number &&
      ['booked', 'reserved', 'confirmed'].includes(b.status.toLowerCase())
    );

    return {
      ...room,
      status: isBooked ? 'Booked' : 'Available',
    };
  });

  const filteredRooms = roomsWithStatus.filter((room) => {
    if (roomFilter === 'available') return room.status === 'Available';
    if (roomFilter === 'booked') return room.status === 'Booked';
    return true;
  });

  const toggleFacility = (facility) => {
    setFacilities(prev => ({
      ...prev,
      [facility]: !prev[facility]
    }));
  };

  const resetForm = () => {
    setRoomNumber('');
    setBedType('Double bed');
    setRoomFloor('Ground floor');
    setFacilities({
      AC: false,
      Shower: false,
      Towel: false,
      TV: false,
      Bathtub: false,
    });
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();

    const selectedFacilities = Object.entries(facilities)
      .filter(([_, checked]) => checked)
      .map(([facility]) => facility)
      .join(', ');

    const newRoom = {
      room_number: roomNumber,
      bed_type: bedType,
      floor: roomFloor,
      facility: selectedFacilities
    };

    try {
      const res = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRoom)
      });

      if (res.ok) {
        alert('Room added successfully');
        resetForm();
        setShowAddPopup(false);
        fetchRooms();
      } else {
        alert('Failed to add room');
      }
    } catch (error) {
      console.error('Add room error:', error);
      alert('Error adding room');
    }
  };

  return (
    <div className='all'>
      <Sidebar />
      <div className="rooms-container">
        <h2>Rooms</h2>

       
        <div className="room-filters">
          <button onClick={() => setRoomFilter('all')}>
            All rooms ({roomsWithStatus.length})
          </button>
          <button onClick={() => setRoomFilter('available')}>
            Available ({roomsWithStatus.filter(r => r.status === 'Available').length})
          </button>
          <button onClick={() => setRoomFilter('booked')}>
            Booked ({roomsWithStatus.filter(r => r.status === 'Booked').length})
          </button>
          <button className="add-room-btn" onClick={() => setShowAddPopup(true)}>
            ➕ Add Room
          </button>
        </div>

        <table className="rooms-table">
          <thead>
            <tr>
              <th>Room Number</th>
              <th>Bed Type</th>
              <th>Room Floor</th>
              <th>Room Facility</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.length > 0 ? (
              filteredRooms.map((room, i) => (
                <tr key={i}>
                  <td>{room.room_number}</td>
                  <td>{room.bed_type}</td>
                  <td>{room.floor}</td>
                  <td>{room.facility}</td>
                  <td>
                    <span className={`status ${room.status.toLowerCase()}`}>
                      {room.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>No rooms found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
      {showAddPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Add Room</h3>
            <form onSubmit={handleAddRoom}>
              <label>
                Room Number:
                <input
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  required
                />
              </label>

              <label>
                Bed Type:
                <select value={bedType} onChange={(e) => setBedType(e.target.value)}>
                  <option>Double bed</option>
                  <option>Single bed</option>
                  <option>Triple Bed</option>
                  <option>VIP</option>
                </select>
              </label>

              <label>
                Room Floor:
                <select value={roomFloor} onChange={(e) => setRoomFloor(e.target.value)}>
                  <option>Ground floor</option>
                  <option>Floor 1</option>
                  <option>Floor 2</option>
                  <option>Floor 3</option>
                </select>
              </label>

              <fieldset>
                <legend>Facilities:</legend>
                {Object.keys(facilities).map(facility => (
                  <label key={facility}>
                    <input
                      type="checkbox"
                      checked={facilities[facility]}
                      onChange={() => toggleFacility(facility)}
                    />
                    {facility}
                  </label>
                ))}
              </fieldset>

              <div className="form-buttons">
                <button type="submit">Add Room</button>
                <button type="button" onClick={() => { setShowAddPopup(false); resetForm(); }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
