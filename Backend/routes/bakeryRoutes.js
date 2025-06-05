import express from "express";
import BakeryBooking from "../models/BakeryBooking.js";

const router = express.Router();

router.post("/book-bakery-demo", async (req, res) => {
  try {
    const newBooking = new BakeryBooking(req.body);
    await newBooking.save();
    res.status(201).json({ message: "Demo booked successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while booking demo" });
  }
});

export default router;
