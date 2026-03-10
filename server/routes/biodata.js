// const express = require("express");
// const router = express.Router();
// const db = require("../db");

// // Save Biodata
// router.post("/save", (req, res) => {

//   const {
//     user_id,
//     full_name,
//     dob,
//     age,
//     gender,
//     religion,
//     education,
//     profession,
//     father_name,
//     mother_name,
//     address,
//     photo
//   } = req.body;

//   const sql = `
//     INSERT INTO biodata
//     (user_id, full_name, dob, age, gender, religion, education, profession, father_name, mother_name, address, photo)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       user_id,
//       full_name,
//       dob,
//       age,
//       gender,
//       religion,
//       education,
//       profession,
//       father_name,
//       mother_name,
//       address,
//       photo
//     ],
//     (err, result) => {
//       if (err) {
//         console.log(err);
//         res.status(500).json({ message: "Error saving biodata" });
//       } else {
//         res.json({ message: "Biodata saved successfully" });
//       }
//     }
//   );
// });

// module.exports = router;




// const express = require("express");
// const router = express.Router();
// const db = require("../db");

// router.post("/save", (req, res) => {

//   const {
//     full_name,
//     dob,
//     age,
//     gender,
//     religion,
//     education,
//     profession,
//     father_name,
//     mother_name,
//     address
//   } = req.body;

//   const user_id = 1; // temporary user id

//   const sql = `
//     INSERT INTO biodata
//     (user_id, full_name, dob, age, gender, religion, education, profession, father_name, mother_name, address)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       user_id,
//       full_name,
//       dob,
//       age,
//       gender,
//       religion,
//       education,
//       profession,
//       father_name,
//       mother_name,
//       address
//     ],
//     (err, result) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({ message: "Error saving biodata" });
//       }

//       res.json({ message: "Biodata saved successfully" });
//     }
//   );
// });

// module.exports = router;


// // const express = require("express");
// // const router = express.Router();
// // const db = require("../db");

// // router.post("/save", (req, res) => {

// //   const {
// //     user_id,
// //     full_name,
// //     dob,
// //     age,
// //     gender,
// //     religion,
// //     education,
// //     profession,
// //     father_name,
// //     mother_name,
// //     address,
// //     photo
// //   } = req.body;

// //   const sql = `
// //     INSERT INTO biodata
// //     (user_id, full_name, dob, age, gender, religion, education, profession, father_name, mother_name, address, photo)
// //     VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
// //   `;

// //   db.query(sql,
// //   [user_id, full_name, dob, age, gender, religion, education, profession, father_name, mother_name, address, photo],
// //   (err,result)=>{

// //    if (err) {
// //   console.log("MYSQL ERROR:", err);
// //   return res.status(500).json({ message: err.message });
// // }

// //     res.json({message:"Biodata saved successfully"});
// //   });

// // });

// // module.exports = router;




const express = require("express");
const router = express.Router();
const db = require("../db");

// Save Biodata
router.post("/save", (req, res) => {

  const {
    user_id,
    full_name,
    dob,
    age,
    gender,
    religion,
    education,
    profession,
    father_name,
    mother_name,
    address,
    photo
  } = req.body;

  const sql = `
    INSERT INTO biodata
    (user_id, full_name, dob, age, gender, religion, education, profession, father_name, mother_name, address, photo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      user_id,
      full_name,
      dob,
      age,
      gender,
      religion,
      education,
      profession,
      father_name,
      mother_name,
      address,
      photo
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json({ message: "Error saving biodata" });
      } else {
        res.json({ message: "Biodata saved successfully" });
      }
    }
  );
});

router.get("/all", (req, res) => {

  const sql = "SELECT * FROM biodata";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});


// GET SINGLE BIODATA BY ID
router.get("/:id", (req, res) => {

  const sql = "SELECT * FROM biodata WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result[0]);

  });

});



module.exports = router;

