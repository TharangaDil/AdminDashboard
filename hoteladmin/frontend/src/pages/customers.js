import React, { useState, useEffect } from 'react';
import '../styles/customers.css';
import Sidebar from '../components/sidebar';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '' });

  const fetchCustomers = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/customers?sortField=${sortField}&sortOrder=${sortOrder}&search=${encodeURIComponent(searchTerm)}`);
      const data = await res.json();
      if (Array.isArray(data)) setCustomers(data);
    } catch (err) {
      console.error('Error fetching customers:', err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [sortField, sortOrder, searchTerm]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openAddForm = () => {
    setFormData({ name: '', email: '', phone: '', date: '' });
    setIsEditing(false);
    setShowForm(true);
  };

  const openEditForm = (customer) => {
    setFormData({
      name: customer.customer_name,
      email: customer.email,
      phone: customer.phone,
      date: customer.registered_date,
    });
    setIsEditing(true);
    setSelectedCustomerId(customer.customer_id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEditing
      ? `http://localhost:5000/api/customers/${selectedCustomerId}`
      : 'http://localhost:5000/api/customers';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        fetchCustomers();
        setShowForm(false);
      }
    } catch (err) {
      console.error('Failed to save customer:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        const res = await fetch(`http://localhost:5000/api/customers/${id}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          fetchCustomers();
        }
      } catch (err) {
        console.error('Failed to delete:', err);
      }
    }
  };

  return (
    <div className="all">
      <Sidebar />
      <div className="customers">
        <h2>Customers</h2>
        <div className="top-bar">
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            
            <input type="text" placeholder="Search by name or email..."className="search-bar"value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
        </div>
       
          <div className="btn-sec">
            <button className="cusaddbtn" onClick={openAddForm}>➕ Add Customer</button>
            <div className='sort-button'>
              <button onClick={() => handleSort('name')} className="sort-btn">
              Sort by Name {sortField === 'name' && (sortOrder === 'asc' ? '🔼' : '🔽')}
            </button>
            <button onClick={() => handleSort('customer_id')} className="sort-btn">
              Sort by ID {sortField === 'customer_id' && (sortOrder === 'asc' ? '🔼' : '🔽')}
            </button>
            </div>
          </div>


        <table className="customer-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Registered Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(customers) && customers.length > 0 ? (
              customers.map((cus) => (
                <tr key={cus.customer_id}>
                  <td>{cus.customer_id}</td>
                  <td>{cus.customer_name}</td>
                  <td>{cus.email}</td>
                  <td>{cus.phone}</td>
                  <td>{cus.registered_date}</td>
                  <td>
                    <button className="edit-btn" onClick={() => openEditForm(cus)}>✏️</button>
                    <button className="delete-btn" onClick={() => handleDelete(cus.customer_id)}>🗑️</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center' }}>No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>

        {showForm && (
          <div className="modal">
            <div className="modal-content">
              <h3>{isEditing ? 'Edit Customer' : 'Add New Customer'}</h3>
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
                <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleInputChange} required />
                <input type="date" name="date" placeholder="Registered Date" value={formData.date} onChange={handleInputChange} required />
                <div className="modal-actions">
                  <button type="submit" className="save-btn">Save</button>
                  <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Customers;
