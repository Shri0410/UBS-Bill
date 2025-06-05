import express from "express";
import CloudKitchen from "../models/CloudKitchen.js";

const router = express.Router();

router.post("/cloud-kitchen", async (req, res) => {
  const { ownerName, restaurantName, contactNumber, email, restaurantAddress } = req.body;

  if (!ownerName || !restaurantName || !contactNumber || !email || !restaurantAddress) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const newEntry = new CloudKitchen({
      ownerName,
      restaurantName,
      contactNumber,
      email,
      restaurantAddress
    });

    await newEntry.save();
    res.status(201).json({ message: "Form submitted successfully!" });
  } catch (err) {
    console.error("Error saving form:", err);
    res.status(500).json({ error: "Server error occurred." });
  }
});

export default router;