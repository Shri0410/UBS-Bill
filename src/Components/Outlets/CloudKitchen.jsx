import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/ck.png"
import cktBanner from "../../assets/OutletBaner/cloudKitchen.jpg"

export default function CloudKitchen() {
  return (
    <div>
            <style>{`
        .highlights-section4 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${cktBanner}) center center;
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
      <div className="highlights-section4">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Smart Billing for Smart Kitchens</h2>
            <p className="highlight-subtitle">
              Optimize delivery operations and manage multi-brand menus with our seamless billing solution.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Cloud Kitchen"
        imageOne={BakeryImg}
        altOne="AI Collaboration"
        content="Our cloud kitchen billing solution is built for delivery-first businesses, offering full control over multi-brand kitchens through one unified system. Manage virtual menus, delivery platforms, and shared inventory with real-time visibility and accuracy.

Enable fast order flow with kitchen display systems, auto-order import from aggregators, and station-level order routing. Our software simplifies multi-brand management while ensuring each outlet maintains identity and efficiency.

Track item-wise costs, batch-level prep, and wastage analytics to reduce overhead and enhance profitability. With integrated reporting and centralized pricing, managing a scalable, data-driven cloud kitchen becomes seamless."
      />

    </div>
  );
}
