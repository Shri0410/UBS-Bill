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
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${fcBanner}) center center;
>>>>>>> 814e09fba905b8fbec29f35e62f38111c76c11e6
          background-size: cover;
          width: 100%;
          height: auto;
          color: white;
          padding: 60px 20px;
          margin-top: 50px;
        }

        .highlights-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
        }

        .highlight-text {
          flex: 1;
          min-width: 300px;
        }

        .highlight-text h2 {
          font-size: 40px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .highlight-subtitle {
          font-size: 18px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .highlights-section3 {
            padding: 40px 15px;
            text-align: center;
          }

          .highlights-container {
            flex-direction: column;
            align-items: center;
          }

          .highlight-text h2 {
            font-size: 28px;
          }

          .highlight-subtitle {
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          .highlight-text h2 {
            font-size: 24px;
          }

          .highlight-subtitle {
            font-size: 15px;
          }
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
