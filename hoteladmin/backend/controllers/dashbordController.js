const db = require('../config/db');

exports.getDashboardStats = async (req, res) => {
  try {
   
    const [totalBookingsResult] = await db.query('SELECT COUNT(*) AS totalBookings FROM booking');
    const [activeCustomersResult] = await db.query(
      'SELECT COUNT(DISTINCT customer_Name) AS activeCustomers FROM booking WHERE status = "confirmed"'
    );

    
    const [totalRevenueResult] = await db.query('SELECT IFNULL(SUM(amount), 0) AS totalRevenue FROM booking');

    const stats = {
      totalBookings: totalBookingsResult[0]?.totalBookings || 0,
      activeCustomers: activeCustomersResult[0]?.activeCustomers || 0,
      totalRevenue: totalRevenueResult[0]?.totalRevenue || 0,
    };

    res.json(stats);
  } catch (err) {
    console.error('Error fetching dashboard stats:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};

exports.getTopCustomers = async (req, res) => {
  const query = `
    SELECT customer_Name AS name, SUM(amount) AS totalAmount
    FROM booking
    GROUP BY customer_Name
    ORDER BY totalAmount DESC
    LIMIT 4
  `;

  try {
    const [results] = await db.query(query);
    res.json(results);
  } catch (err) {
    console.error('Error fetching top customers:', err);
    res.status(500).json({ error: 'Failed to fetch top customers' });
  }
};

exports.getMonthlyBookingCounts = async (req, res) => {
  try {
  
    const [rows] = await db.query(`
      SELECT 
        MONTH(date) AS month_num, 
        COUNT(*) AS booking_count
      FROM booking
      GROUP BY MONTH(date)
      ORDER BY month_num
    `);

    res.json(rows);
  } catch (err) {
    console.error('Error fetching monthly booking counts:', err);
    res.status(500).json({ error: 'Failed to fetch monthly booking counts' });
  }
};
