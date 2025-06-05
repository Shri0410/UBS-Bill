import express from "express";
import B2BPartner from "../models/B2BPartner.js";

const router = express.Router();

router.post("/b2b", async (req, res) => {
  try {
    const partner = new B2BPartner(req.body);
    await partner.save();
    res.status(201).json({ message: "B2B Partner data saved successfully!" });
  } catch (error) {
    console.error("Error saving B2B Partner data:", error);
    res.status(500).json({ message: "Failed to save data", error });
  }
});

export default router;
