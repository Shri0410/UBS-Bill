import express from "express";
import { randomUUID } from "crypto";
import { StandardCheckoutPayRequest } from "pg-sdk-node";
import Billing from "../models/Billing.js";
import { phonepeClient } from "../phonepeClient.js";

const router = express.Router();

router.post("/initiate", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, referral, amount } = req.body;

    const billing = new Billing({
      firstName,
      lastName,
      email,
      phone,
      referral,
      amount,
      createdAt: new Date(),
    });

    await billing.save();

    const merchantOrderId = randomUUID();

    const request = StandardCheckoutPayRequest.builder()
      .merchantOrderId(merchantOrderId)
      .amount(amount)
      .redirectUrl(process.env.REDIRECT_URL)
      .build();

    const response = await phonepeClient.pay(request);

    res.json({ redirectUrl: response.redirectUrl });
  } catch (err) {
    console.error("Payment initiation failed:", err);
    res.status(500).json({ error: "Payment initiation failed" });
  }
});

export default router;