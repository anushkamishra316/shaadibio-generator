const express = require("express");
const router = express.Router();

// Upgrade user to premium
router.post("/upgrade", async (req, res) => {

  try {

    const { userId } = req.body;

    // Here you can update user premium status in DB
    // Example:
    // await User.findByIdAndUpdate(userId, { isPremium: true });

    res.json({
      success: true,
      message: "User upgraded to premium"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Upgrade failed"
    });

  }

});

module.exports = router;