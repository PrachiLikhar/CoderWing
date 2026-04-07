import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js"
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://prachilikhar74_db_user:STSfX8rkYREaDUhl@cluster0.hbsj2xx.mongodb.net/Electro_mart")
  .then(() => console.log("MongoDB connected"));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("api/cart",cartRoutes);
app.listen(5000, () => console.log("Server running"));