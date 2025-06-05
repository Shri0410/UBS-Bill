// routes/foodChainRoutes.js
import express from 'express';
import FoodChainBooking from '../models/FoodChainBooking.js';

const router = express.Router();

// POST /api/food-chain/book
router.post('/book', async (req, res) => {
  try {
    const newBooking = new FoodChainBooking(req.body);
    await newBooking.save();
    res.status(201).json({ message: 'Booking saved successfully' });
  } catch (error) {
    console.error('Error saving booking:', error);
    res.status(500).json({ error: 'Failed to save booking' });
  }
});

export default router;
