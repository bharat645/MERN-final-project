
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/ordercontroller");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Create Order
router.post("/", protect, createOrder);

// Customer Orders
router.get("/myorders", protect, getMyOrders);

// Admin: Get All Orders
router.get("/", protect, admin, getAllOrders);

// Admin: Update Order Status
router.put("/:id/status", protect, admin, updateOrderStatus);

// Get Single Order
router.get("/:id", protect, getOrderById);

module.exports = router;
