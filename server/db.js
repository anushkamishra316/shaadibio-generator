// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "your_mysql_password",
//   database: "shaadibio_db"
// });

// db.connect((err) => {
//   if (err) {
//     console.log("Database connection failed");
//   } else {
//     console.log("MySQL Connected");
//   }
// });

// module.exports = db;

const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "aayushi",
  database: "shaadibio_db"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed", err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;