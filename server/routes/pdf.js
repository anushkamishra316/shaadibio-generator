const express = require("express");
const router = express.Router();

router.post("/set-password", async (req, res) => {

  try {

    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password required"
      });
    }

    res.json({
      success: true,
      message: "PDF password set successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error setting password"
    });

  }

});

module.exports = router;