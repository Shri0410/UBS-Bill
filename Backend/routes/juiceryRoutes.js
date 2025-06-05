// routes/juiceryRoutes.js
import express from "express";
import JuiceryDemo from "../models/JuiceryDemo.js";

const router = express.Router();

// POST /api/book-demo/juicery
router.post("/", async (req, res) => {
  try {
    const formData = new JuiceryDemo(req.body);
    await formData.save();
    res.status(201).json({ message: "Juicery demo data saved successfully" });
  } catch (error) {
    console.error("Error saving demo form:", error);
    res.status(500).json({ error: "Failed to save juicery demo form" });
  }
});

export default router;
