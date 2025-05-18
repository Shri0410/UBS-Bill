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
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${JuiceryBanner}) center center;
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
        content="Built for health-focused brands, our juicery billing software streamlines counter sales, order tracking, and recipe-level stock management. Create juices, smoothies, and detox packs with precision and speed.

Customize your offerings with add-ons, dietary tags, and quick-reorder options. Enable fast billing, mobile payments, and integrations with online delivery platforms.

Get real-time insights on fruit and ingredient usage, automate procurement alerts, and manage seasonal menus with ease.

From high-street juice bars to multi-branch wellness brands, our solution delivers freshness, both in service and operations."
      />
    </div>
  );
}
