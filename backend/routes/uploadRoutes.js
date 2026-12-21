
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadmiddleware");
const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const { uploadImage } = require("../controllers/uploadcontroller");

router.post("/", protect, admin, upload.single("image"), uploadImage);

module.exports = router;
