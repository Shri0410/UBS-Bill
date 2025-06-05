import express from 'express';
import HotelBooking from '../models/hotelBooking.js ';

const router = express.Router();

// POST /api/hotel-booking
router.post('/hotel-booking', async (req, res) => {
  try {
    const newBooking = new HotelBooking(req.body);
    await newBooking.save();
    res.status(201).json({ message: 'Booking submitted successfully' });
  } catch (error) {
    console.error('Hotel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;