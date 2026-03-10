// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const db = require("../db");

// const router = express.Router();


// router.post("/register", async (req, res) => {
//   const { name, email, password } = req.body;

//   const hashedPassword = await bcrypt.hash(password, 10);

//   db.query(
//     "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
//     [name, email, hashedPassword],
//     (err) => {
//       if (err) return res.status(500).json(err);
//       res.json({ message: "User registered successfully" });
//     }
//   );
// });

// module.exports = router;




// const express = require("express");
// const router = express.Router();

// // test route
// router.get("/test", (req, res) => {
//   res.send("Auth route working");
// });

// module.exports = router;





const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



router.post("/register", (req, res) => {

  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

  db.query(sql, [name, email, password], (err, result) => {

    if(err){
      res.json({message:"Registration failed"});
    } else {
      res.json({message:"Registration successful"});
    }

  });

});






router.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if(result.length > 0){
      res.json({message:"Login successful"});
    } else {
      res.json({message:"Login failed"});
    }

  });

});


module.exports = router;