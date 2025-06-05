import express from "express";
import IcecreamDemo from "../models/IcecreamDemo.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const formData = new IcecreamDemo(req.body);
    await formData.save();
    res.status(201).json({ message: "Icecream demo data saved successfully" });
  } catch (error) {
    console.error("Error saving form data:", error);
    res.status(500).json({ error: "Failed to save demo form" });
  }
});

export default router;
