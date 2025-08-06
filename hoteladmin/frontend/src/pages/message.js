import React, { useEffect, useState } from 'react';
import '../styles/message.css';
import Sidebar from '../components/sidebar';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState('');
  const [showReplyPopup, setShowReplyPopup] = useState(false);
  const [replyEmail, setReplyEmail] = useState('');
  const [replyMsg, setReplyMsg] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const fetchMessages = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/messages');
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleReply = (email) => {
    setReplyEmail(email);
    setReplyMsg('');
    setShowReplyPopup(true);
  };

  const handleSendReply = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/messages/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: replyEmail, message: replyMsg }),
      });

      if (res.ok) {
        alert('Reply sent successfully');
        setShowReplyPopup(false);
      } else {
        alert('Failed to send reply');
      }
    } catch (err) {
      console.error('Error sending reply:', err);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this message?');
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('Message deleted');
        fetchMessages();
      } else {
        alert('Failed to delete message');
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  const filteredMessages = messages.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.msg.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='all'>
      <Sidebar />
      <div className="booking-container">
        <h2>Customer Messages</h2>
        <input
          type="text"
          placeholder="Search by customer name..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <table className="booking-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMessages.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>{m.msg}</td>
                <td>{m.created_at}</td>
                <td>
                  <button onClick={() => handleReply(m.email)} className='replybtn'>Reply</button>
                  <button onClick={() => handleDelete(m.id)} className='deletebtn'>Delete</button>
                </td>
              </tr>
            ))}
            {filteredMessages.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>No messages found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showReplyPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>Reply to: {replyEmail}</h3>
            <textarea
              rows="5"
              value={replyMsg}
              onChange={(e) => setReplyMsg(e.target.value)}
              placeholder="Enter your message..."
            ></textarea>
            <div className="form-buttons">
              <button onClick={handleSendReply}>Send</button>
              <button onClick={() => setShowReplyPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
