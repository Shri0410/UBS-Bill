import express from 'express';
import QsrForm from '../models/QsrForm.js';

const router = express.Router();

router.post('/qsr-form', async (req, res) => {
  try {
    const formData = req.body;
    const newEntry = new QsrForm(formData);
    await newEntry.save();
    res.status(201).json({ message: 'Form submitted successfully' });
  } catch (error) {
    console.error('Error saving form:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

export default router;
