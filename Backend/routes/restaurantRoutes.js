import express from "express";
import RestaurantBooking from "../models/RestaurantBooking.js";

const router = express.Router();

router.post("/book-restaurant-demo", async (req, res) => {
  try {
    const newBooking = new RestaurantBooking(req.body);
    await newBooking.save();
    res.status(201).json({ message: "Restaurant demo booked successfully!" });
  } catch (err) {
    console.error("Error saving restaurant booking:", err);
    res.status(500).json({ error: "Failed to book restaurant demo" });
  }
});

export default router;
