import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ ADD PRODUCT API
router.post("/add", async (req, res) => {
  try {
    const { name, price, image } = req.body;

    const product = new Product({ name, price, image });
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ GET PRODUCTS
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;