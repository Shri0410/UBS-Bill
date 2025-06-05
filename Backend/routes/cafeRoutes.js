import express from "express";
import CafeBooking from "../models/CafeBooking.js";

const router = express.Router();

router.post("/book-cafe-demo", async (req, res) => {
  try {
    const newBooking = new CafeBooking(req.body);
    await newBooking.save();
    res.status(201).json({ message: "Cafe demo booked successfully!" });
  } catch (error) {
    console.error("Failed to save cafe booking:", error);
    res.status(500).json({ error: "Failed to book cafe demo" });
  }
});

export default router;
