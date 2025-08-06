import React from "react";
import { Link } from "react-router-dom";
import '../styles/sidebar.css';
import profileImg from '../components/images/profile.png';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <div className="hotelname">Lumora</div>
      </div>

      <nav className="sidebar-nav">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/customers">Customers</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/messages">Messages</Link>
        <Link to="/rate">Rate</Link>
        <Link to="/">Logout</Link>
      </nav>

      <div className="admin-profile">
        <img src={profileImg} alt="Admin" className="admin-img" />
        <div className="admin-details">
          <p className="admin-role">Admin</p>
          <p className="admin-email">admin@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
