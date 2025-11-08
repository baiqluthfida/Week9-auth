import express from "express";
import { getProducts, addProduct } from "../controller/productController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateToken, getProducts);
router.post("/", authenticateToken, addProduct);

export default router;
