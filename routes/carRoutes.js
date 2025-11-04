const express = require("express");
const router = express.Router();

// Import controller dan middleware
const carController = require("../controller/carController.js");
const validateCar = require("../middleware/carValidate.js");
const authenticateToken = require("../middleware/authMiddleware.js");

// ===================== ROUTES ===================== //

// ✅ GET semua data mobil (hanya user login yang bisa akses)
router.get("/", authenticateToken, carController.getAllCars);

// ✅ GET data mobil berdasarkan ID
router.get("/:id", carController.getCarById);

// ✅ POST buat mobil baru (harus login + validasi input)
router.post("/", authenticateToken, validateCar, carController.createCar);

// ✅ PUT update mobil berdasarkan ID (harus login + validasi)
router.put("/:id", authenticateToken, validateCar, carController.updateCar);

// ✅ DELETE mobil berdasarkan ID (tambahan fitur opsional)
router.delete("/:id", authenticateToken, carController.deleteCar);

module.exports = router;
