import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// add to cart
router.post("/add", async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cartItem = new Cart({ userId, productId });
    await cartItem.save();

    res.json({ message: "Added to cart ✅" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
});

// get cart
router.get("/:userId", async (req, res) => {
  const items = await Cart.find({ userId: req.params.userId });
  res.json(items);
});

export default router;