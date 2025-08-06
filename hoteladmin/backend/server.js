const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Existing auth routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// New dashboard routes
const dashboardRoutes = require('./routes/dashboard');
app.use('/api/dashboard', dashboardRoutes);

//booking
const bookingRoutes = require('./routes/bookings');
app.use('/api/bookings', bookingRoutes);

//customers
const customersRoutes = require('./routes/customers');
app.use('/api/customers', customersRoutes);

//rooms
const roomsRoutes = require('./routes/rooms');
app.use('/api/rooms', roomsRoutes);

//messages
const messagesRoutes = require('./routes/messages');
app.use('/api/messages', messagesRoutes);

//rates
const ratesRoutes = require('./routes/rates');
app.use('/api/rates', ratesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
