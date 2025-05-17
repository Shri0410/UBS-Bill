import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/foodchain.png"
import fcBanner from "../../assets/OutletBaner/foodChain.jpg"

export default function FoodChain() {
  return (
    <div>
            <style>{`
        .highlights-section6 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${fcBanner}) center center;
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
      <div className="highlights-section6">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Bill Smarter, Grow Faster.</h2>
            <p className="highlight-subtitle">
              Standardize billing across all locations and gain real-time insights to scale your food chain effortlessly.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food Chain Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Our solutions for food chains help unify operations across multiple outlets, ensuring consistent service, centralized control, and enhanced decision-making. With integrated billing, inventory, and analytics, we empower brands to scale efficiently and maintain operational excellence across all branches.

From quick-service restaurants to multi-location dine-in chains, we streamline kitchen workflows, enable real-time stock visibility, and improve turnaround time. Franchise-ready features allow flexible branding with a shared backend system.

Gain access to role-based dashboards, loyalty programs, supplier coordination, and smart performance reports — all from a single interface. Whether it's order syncing, recipe-level tracking, or chain-wide pricing updates, we make managing food chains simpler, smarter, and scalable."
      />
    </div>
  );
}
