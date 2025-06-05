// routes/foodTruckRoutes.js
import express from "express";
import FoodTruck from "../models/FoodTruck.js";

const router = express.Router();

// POST: /api/food-truck-booking
router.post("/food-truck-booking", async (req, res) => {
  try {
    const newEntry = new FoodTruck(req.body);
    await newEntry.save();
    res.status(201).json({ message: "Food Truck demo booked successfully!" });
  } catch (error) {
    console.error("Error saving food truck form:", error);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

export default router;