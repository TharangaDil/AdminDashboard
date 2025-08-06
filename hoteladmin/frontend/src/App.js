import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/dashboard';
import Login from './pages/login';
import Customers from './pages/customers';
import BookingPage from './pages/booking';
import RoomsPage from './pages/rooms';
import RatePage from './pages/rate';
import Messages from './pages/message';

function App() {
  return (
    <Router>
      <div className='App'>
          <Routes>
            <Route path="/" element={<Login/>} />
            <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/customers" element={<Customers />} />
           <Route path="/booking" element={<BookingPage />} />
           <Route path="/rooms" element={<RoomsPage />} />
           <Route path="/rate" element={<RatePage />} />
           <Route path="/messages" element={<Messages />} />
          </Routes>
     
      </div>
    </Router>
  );
}

export default App;
