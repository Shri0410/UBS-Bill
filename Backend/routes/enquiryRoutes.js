// routes/enquiryRoutes.js
import express from "express";
import Enquiry from "../models/Enquiry.js";

const router = express.Router();

router.post("/enquiry", async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();
    res.status(201).json({ message: "Enquiry submitted successfully" });
  } catch (error) {
    console.error("Error saving enquiry:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
