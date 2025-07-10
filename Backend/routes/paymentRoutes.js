import express from "express";
import crypto from "crypto";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/create-order", async (req, res) => {
  try {
    const { name, email, phone, amount } = req.body;

    console.log("🔔 Incoming Payment Request:", { name, email, phone, amount });

    const merchantId = process.env.PHONEPE_MERCHANT_ID;
    const saltKey = process.env.PHONEPE_SALT_KEY;
    const saltIndex = process.env.PHONEPE_SALT_INDEX;
    const baseUrl = process.env.PHONEPE_BASE_URL;

    // ✅ Validate required envs
    if (!merchantId || !saltKey || !saltIndex || !baseUrl) {
      throw new Error("One or more PhonePe ENV variables are missing.");
    }

    const transactionId = `TXN_${Date.now()}`;
    const redirectUrl = `http://localhost:3000/payment-success`;
    const callbackUrl = `http://localhost:8080/api/payment/callback`;

    // ✅ Correct payload field name: merchantTransactionId (NOT transactionId)
    const payload = {
      merchantId,
      merchantTransactionId: transactionId,
      merchantUserId: email,
      amount: Number(amount), // must be a number
      redirectUrl,
      redirectMode: "POST",
      callbackUrl,
      mobileNumber: phone,
      paymentInstrument: {
        type: "PAY_PAGE",
      },
    };

    const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64");

    // ✅ Correct hashing string and path
    const stringToHash = payloadBase64 + "/pg/v1/pay" + saltKey;
    const xVerify = crypto
      .createHash("sha256")
      .update(stringToHash)
      .digest("hex") + "###" + saltIndex;

    console.log("📦 Payload Base64:", payloadBase64);
    console.log("🔐 x-verify:", xVerify);

    const response = await axios.post(
      `${baseUrl}/pg/v1/pay`,
      { request: payloadBase64 },
      {
        headers: {
          "Content-Type": "application/json",
          "X-VERIFY": xVerify,
          "X-MERCHANT-ID": merchantId,
        },
      }
    );

    console.log("📨 PhonePe Response:", response.data);

    const redirectUrlFromPhonePe = response?.data?.data?.instrumentResponse?.redirectInfo?.url;

    if (redirectUrlFromPhonePe) {
      res.status(200).json({ checkoutUrl: redirectUrlFromPhonePe });
    } else {
      console.error("❌ No redirect URL from PhonePe:", response.data);
      res.status(500).json({ error: "PhonePe did not return a valid URL" });
    }
  } catch (error) {
    console.error("🔥 Payment initiation failed:", error.message);
    res.status(500).json({ error: "Payment initiation failed" });
  }
});

export default router;
