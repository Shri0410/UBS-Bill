import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import Career from "../models/Career.js";

const router = express.Router();

// __dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// POST /api/career
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      mobile,
      email,
      currentAddress,
      permanentAddress,
      jobRole,
      coverLetter,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Resume is required." });
    }

    const newCareer = new Career({
      firstName,
      lastName,
      mobile,
      email,
      currentAddress,
      permanentAddress,
      jobRole,
      coverLetter,
      resumePath: req.file.path,
    });

    await newCareer.save();
    res.status(200).json({ message: "Application submitted successfully." });
  } catch (error) {
    console.error("Submission error:", error);
    res.status(500).json({ message: "Server error." });
  }
});

export default router;
