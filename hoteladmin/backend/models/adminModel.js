const db = require('../config/db');

function findByEmail(email) {
  return db.query('SELECT * FROM admin WHERE email = ?', [email])
    .then(([rows]) => {
      if (rows.length === 0) return null;
      return rows[0];
    });
}

module.exports = { findByEmail };
