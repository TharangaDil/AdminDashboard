const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashbordController.js');

router.get('/stats', dashboardController.getDashboardStats);
router.get('/top-customers', dashboardController.getTopCustomers);


module.exports = router;
