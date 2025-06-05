// routes/salesRoutes.js
import express from "express";
import Sales from "../models/Sales.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newSales = new Sales(req.body);
    await newSales.save();
    res.status(200).json({ message: "Sales data submitted successfully!" });
  } catch (error) {
    console.error("❌ Error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

export default router;
