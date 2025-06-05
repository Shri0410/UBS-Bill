import express from "express";
import FoodCourtBooking from "../models/FoodCourtBooking.js";

const router = express.Router();

router.post("/book-demo", async (req, res) => {
  const { ownerName, restaurantName, email, contactNumber, restaurantAddress } = req.body;

  try {
    const newBooking = new FoodCourtBooking({
      ownerName,
      restaurantName,
      email,
      contactNumber,
      restaurantAddress
    });

    await newBooking.save();
    res.status(201).json({ message: "Demo booked successfully!" });
  } catch (error) {
    console.error("Error saving demo:", error);
    res.status(500).json({ error: "Server Error. Please try again later." });
  }
});

export default router;
