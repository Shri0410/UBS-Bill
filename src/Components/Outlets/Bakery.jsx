import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/bakery.png"
import bakerybanner from "../../assets/OutletBaner/BakeryBanner.jpg"


export default function Bakery() {
  return (
    <div>
      <style>{`
        .highlights-section9 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${bakerybanner}) center center;
          background-size: cover;
          width: 100%;
          height: 250px;
          color: white;
          padding: 50px 20px;
          margin-top : 50px;
        }

        .highlights-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0px;
        }

        .highlight-text {
          flex: 1;
          margin-top: 40px;
          min-width: 300px;
        }

        .highlight-text h2 {
          font-size: 45px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .highlight-subtitle {
          font-size: 20px;
        }
      `}</style>
            {/* Highlight Section */}
      <div className="highlights-section9">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Bake Profit into Every Sale</h2>
            <p className="highlight-subtitle">
              Effortless billing and inventory management designed to keep your bakery running smoothly and customers coming back.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Bakery Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="From oven to order, streamline your bakery operations with our all-in-one management software built for bakeries, patisseries, and confectionery shops. Whether you're selling freshly baked breads, cakes, cookies, or custom desserts, our platform ensures smooth daily operations from kitchen to counter.

Handle real-time POS billing, manage ingredient-level inventory, automate pre-order tracking, and ensure timely deliveries — all from a single, intuitive dashboard. Our solution also supports batch tracking, expiry management, and seasonal menu customization to keep your bakery fresh and profitable.

Delight customers with personalized orders, loyalty rewards, and festive offers while you gain insights through detailed sales and performance reports."
      />
    </div>
  );
}
