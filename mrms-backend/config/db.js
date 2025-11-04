const mysql = require('mysql2');

// --- !!! CONFIGURE YOUR DATABASE HERE !!! ---
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Your MySQL username
  password: 'Mithun@2004', // Your MySQL password
  database: 'military_resource_management_system' // Your database name
});

db.connect(err => {
  if (err) {
    console.error('ERROR connecting to MySQL:', err);
    return;
  }
  console.log('Successfully connected to MySQL database.');
});

module.exports = db;