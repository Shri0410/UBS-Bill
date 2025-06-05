import express from 'express';
import Subscription from '../models/Subscription.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// @route   POST /api/subscription/subscribe
// @desc    Create a new subscription
// @access  Public
router.post('/subscribe', async (req, res) => {
  const { name, email, phone, planType } = req.body;

  try {
    // Check for duplicate email or phone
    const existingSubscription = await Subscription.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingSubscription) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone number already exists.',
      });
    }

    // Generate unique subscription ID
    const subscriptionId = uuidv4();

    const subscription = new Subscription({
      name,
      email,
      phone,
      planType,
      subscriptionId,
      status: 'active',
    });

    await subscription.save();

    res.status(201).json({
      success: true,
      message: 'Subscription successful.',
      subscriptionId,
    });
  } catch (error) {
    console.error('Subscription Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error.',
      error: error.message,
    });
  }
});

// @route   GET /api/subscription/renew/:id
// @desc    Get subscription details for renewal
// @access  Public
router.get('/renew/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const subscription = await Subscription.findOne({ subscriptionId: id });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription ID not found.',
      });
    }

    res.status(200).json({
      success: true,
      subscription,
    });
  } catch (error) {
    console.error('Renewal Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error.',
      error: error.message,
    });
  }
});

export default router;
