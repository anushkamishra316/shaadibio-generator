const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all users
router.get("/users", (req, res) => {

const sql =  "SELECT * FROM users";

db.query(sql, (err, result) => {
if (err) {
console.log(err);
return res.status(500).json({ error: err });
}

res.json(result);

});

});


// // GET BIODATA
// router.get("/biodatas", (req, res) => {

//   const sql = "SELECT id,full_name,religion,profession FROM biodata";

//   db.query(sql, (err, result) => {

//     if (err) {
//       return res.status(500).json(err);
//     }

//     res.json(result);

//   });


router.delete("/users/:id", (req, res) => {

const userId = req.params.id;

const sql = "DELETE FROM users WHERE id = ?";

db.query(sql, [userId], (err, result) => {

if (err) {
console.log(err);
return res.status(500).json({ error: err });
}

res.json({ message: "User deleted successfully" });

});





});


module.exports = router;