
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const User = require("../models/User");

const {
  registerUser,
  loginUser,
  getAllUsers
} = require("../controllers/authcontroller");

// Register API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected User Profile
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Admin Only Route
router.get("/admin", protect, admin, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin"
  });
});

router.get("/users", protect, admin, getAllUsers);

module.exports = router;
