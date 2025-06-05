import express from 'express';
import DataForm from '../models/DataForm.js';

const router = express.Router();

router.post('/submit-form', async (req, res) => {
  try {
    const newEntry = new DataForm(req.body);
    await newEntry.save();
    res.status(201).json({ message: 'Form submitted successfully' });
  } catch (error) {
    console.error('Error saving data:', error);
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

export default router;