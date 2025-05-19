import React, { useState } from "react";

export default function PaymentForm() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const paymentData = {
      amount: parseInt(amount) * 100,
      redirectUrl: "http://localhost:3000/payment-status"
    };

    try {
      setLoading(true);

      const response = await fetch("http://localhost:9000/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentData)
      });

      const data = await response.json();
      console.log("Payment response:", data);

      // 🔁 Optionally redirect if a URL is returned:
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      }

    } catch (error) {
      console.error("Payment initiation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Pay with PhonePe</h2>

      <label>
        Amount (Rs):
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          placeholder="e.g., 500"
        />
      </label>

      <button type="submit" disabled={loading || !amount}>
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}

const formStyle = {
  maxWidth: "400px",
  margin: "20px auto",
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  gap: "12px"
};
