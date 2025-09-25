// config/db.js
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Priy@@2003",
  database: "Employee"
});

db.connect((err) => {
  if (err) console.error("❌ MySQL connection error:", err.message);
  else console.log("✅ Connected to MySQL EmployeeDB");
});

module.exports = db;
