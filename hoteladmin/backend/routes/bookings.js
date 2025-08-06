const express = require('express');
const router = express.Router();
const bookingsController = require('../controllers/bookingController');
const dashboardController = require('../controllers/dashbordController');

router.get('/', bookingsController.getBookings);
router.post('/', bookingsController.addBooking);
router.put('/:id/status', bookingsController.updateBookingStatus);

router.delete('/:id', bookingsController.deleteBooking); 
router.get('/monthly-count', dashboardController.getMonthlyBookingCounts);

module.exports = router;
