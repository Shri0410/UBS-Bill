import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/juicery.png"
import JuiceryBanner from "../../assets/OutletBaner/Juice.jpg"

export default function Juicery() {
  return (
    <div>
            <style>{`
        .highlights-section3 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${JuiceryBanner}) center center;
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
      <div className="highlights-section3">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Fresh Juices, Fresh Billing.</h2>
            <p className="highlight-subtitle">
              Serve health in a glass while we take care of fast, smooth, and efficient billing.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Juicery Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Keep your juicery fresh and flowing with our smart management solution designed for juice bars, smoothie counters, and detox cafés. From seasonal fruits to daily sales, our system helps you stay in complete control of your operations.

With features like real-time billing, customizable combos, and ingredient-based inventory tracking, you can serve up health and flavor with zero hassle. Track freshness, reduce wastage, and manage supplier stock seamlessly — all while enhancing your customer’s experience with faster checkouts and loyalty benefits."
      />
    </div>
  );
}
