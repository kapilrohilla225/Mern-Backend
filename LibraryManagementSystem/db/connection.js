const mysql = require('mysql2');

// 1. Configure the connection parameters
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'Lb_management',
  password: 'Kapil123',
});

// 2. Open the connection and handle potential errors
connection.connect((err) => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Successfully connected to the Lb_management database.');
});

module.exports = connection; 
//connection.end();