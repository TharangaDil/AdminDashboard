import React, { useState, useEffect } from 'react';
import '../styles/dashboard.css';
import Sidebar from '../components/sidebar';
import booking from '../components/images/booking.png';
import customers from '../components/images/customers.png';
import currency from '../components/images/currency.png';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import axios from 'axios';

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [stats, setStats] = useState({
    totalBookings: 0,
    activeCustomers: 0,
    totalRevenue: 0
  });
  const [topCustomers, setTopCustomers] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  const fetchMonthlyBookingCounts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/bookings/monthly-count');
        const data = await res.json();

        const allMonths = [
          "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        const filledData = allMonths.map((month, idx) => {
          const monthData = data.find(d => d.month_num === idx + 1);
          return {
            month,
            count: monthData ? monthData.booking_count : 0,
          };
        });

        setMonthlyData(filledData);
      } catch (err) {
        console.error('Failed to fetch monthly booking counts:', err);
      }
    };
    

  useEffect(() => {
    
    axios.get('http://localhost:5000/api/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(err => console.error('Error fetching stats:', err));


    axios.get('http://localhost:5000/api/dashboard/top-customers')
      .then(res => setTopCustomers(res.data))
      .catch(err => console.error('Error fetching top customers:', err));

       fetchMonthlyBookingCounts();
  }, []);
   


  const maxCount = Math.max(...monthlyData.map(d => d.count), 10);

  return (
    <div className='all'>
      <Sidebar />
      <div className="dashboard">
        <h2>Welcome to Lumora!</h2>

        <div className="cards">
          <div className="card card-booking">
            <div className='details'>
              <img src={booking} alt="Bookings" className="card-img-icon" />
              <div className='txt'>Total Bookings</div>
            </div>
            <div className='num'>{stats.totalBookings}</div>
          </div>

          <div className="card card-customers">
            <div className='details'>
              <img src={customers} alt="Customers" className="card-img-icon" />
              <div className='txt'>Active Customers</div>
            </div>
            <div className='num'>{stats.activeCustomers}</div>
          </div>

          <div className="card card-revenue">
            <div className='details'>
              <img src={currency} alt="Revenue" className="card-img-icon" />
              <div className='txt'>Revenue</div>
            </div>
            <div className='num'>${stats.totalRevenue}</div>
          </div>
        </div>

        <h3>Booking Statistics</h3>
<div className="chart-section">
      <div className="chart-wrapper">
        <div className="y-axis-labels">
          {[maxCount, maxCount * 0.8, maxCount * 0.6, maxCount * 0.4, maxCount * 0.2, 0].map(value => (
            <div key={value} className="y-label">{Math.round(value)}</div>
          ))}
        </div>
        <div className="bar-area">
          <div className="bar-chart">
            {monthlyData.map(({ month, count }) => (
              <div className="bar-wrapper" key={month}>
                
                <div
                  className="bar"
                  style={{ height: `${(count / maxCount) * 100}%` }}
                  title={`${month}: ${count} bookings`}
                ></div>
              </div>
            ))}
          </div>
          <div className="x-axis-line"></div>
          <div className="x-labels">
            {monthlyData.map(({ month }) => (
              <span key={month} className="x-label">{month.substring(0, 3)}</span>
            ))}
          </div>
        </div>
      </div>
   

          <div className="top-customers">
            <h4>Top Customers</h4>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((c, i) => (
                  <tr key={i}>
                    <td>{c.name}</td>
                    <td>${c.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="calendar-container">
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileClassName={({ date }) =>
                date.toDateString() === selectedDate.toDateString() ? 'highlight' : null
              }
            />
            <div className="selected-date">Selected: {selectedDate.toDateString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
