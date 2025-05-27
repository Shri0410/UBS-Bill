import React from "react";
import Retail from "../../assets/retail.png";
import "../Outlets/RetailPOS.css";

export default function RetailPOS() {
  return (
    <div className="retail-system-section">
      <div className="retail-container" style={{ marginTop: "25px" }}>

        <div className="retail-content">
          <h2>Retail & Grocery POS Software</h2>
          <p>
            Our advanced Retail & Grocery Billing Software simplifies daily operations
            for supermarkets, convenience stores, fashion outlets, electronic
            shops, and more. Designed to streamline the checkout process,
            manage stock efficiently, and provide actionable analytics — all
            from a centralized, easy-to-use platform.
          </p>
          <p>
            With seamless POS features, inventory tracking, customer loyalty
            tools, GST billing, barcode generation, and real-time reports,
            UBSBill empowers retail businesses of all sizes to serve customers
            faster and better.
          </p>
          <p>
            Trusted by 1000+ retailers across the country, UBSBill is the
            smart solution to take your retail business to the next level.
          </p>
        </div>
        <div className="retail-image">
          <img src={Retail} alt="Retail Billing Software" />
        </div> 
      </div>
    </div>
  );
}
