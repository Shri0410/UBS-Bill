import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/OutletP/fcourt.png"

export default function FoodCourt() {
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
        header="Food Court Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="We partner with food courts to unify operations across multiple counters, streamline billing, and enhance customer experience. Our tailored software solutions ensure real-time kitchen coordination, smart inventory tracking, and centralized control — helping food courts operate efficiently while boosting overall performance."
      />

    </div>
  );
}
