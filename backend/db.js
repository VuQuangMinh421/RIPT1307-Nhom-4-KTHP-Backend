// db.js
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'Minh',
  password: '1234',
  database: 'Web', // Thay bằng tên database của bạn
  port: 3306 
});

module.exports = pool;