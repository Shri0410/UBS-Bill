import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/cafe.png"

export default function Cafe() {
  return (
    <div>
      <style>{`
        .highlights-section3 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url("/src/assets/billing2.jpg") center center;
          background-size: cover;
          width: 100%;
          color: white;
          padding: 50px 20px;
          margin-top : 40px;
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
          margin-top: 10px;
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
      <div className="highlights-section3">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>We want your restaurant to be profitable</h2>
            <p className="highlight-subtitle">
              Flexible and affordable pricing. Made for every growing business.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Cafe Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Crafted for cozy cafés and coffee houses, our Café Management Software simplifies day-to-day operations, from order processing to inventory tracking — so you can focus on creating great experiences for your customers.

Seamlessly handle dine-in, takeaway, and digital menu orders with an intuitive POS interface. Enable quick billing, manage loyalty programs, and offer personalized discounts — all while syncing with kitchen orders in real-time.

Track stock levels of ingredients, monitor best-selling items, and get smart analytics to guide menu decisions. Our solution supports you in reducing wait times, minimizing waste, and delivering consistent service."
      />
    </div>
  );
}
