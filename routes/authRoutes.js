const express = require("express");
const authController = require("../controller/authController.js");
const router = express.Router();

// ✅ Route untuk register
router.post("/register", (req, res) => {
  res.json({ message: "Register berhasil!" });
});

// ✅ Route untuk login
router.post("/login", (req, res) => {
  res.json({ message: "Login berhasil!" });
});

module.exports = router;
