import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';
import logo from '../components/images/logo.png';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  const email = e.target.email.value;
  const password = e.target.password.value;

  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error('Login failed', err);
  }
};


  return (
    <div className="login-page">
      <div className="login-left">
        <img src={logo} alt="Lumora Logo" className="logo-image" />
        <p className="tagline">Inspired Stays for Inspired Journeys.</p>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Admin Login</h2>
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
