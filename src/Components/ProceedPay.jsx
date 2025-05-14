import React from "react";

export default function ProceedPay() {
  const handlePayment = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 1, userId: "123" }),
      });

      if (!response.ok) {
        throw new Error("Payment failed");
      }

      const data = await response.json();
      window.location.href = data.redirectUrl;
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div className="button-wrapper" style={{ margin: "5rem" }}>
      <button className="proceed-payment-button" onClick={handlePayment}>
        Proceed to Pay
      </button>
    </div>
  );
}
