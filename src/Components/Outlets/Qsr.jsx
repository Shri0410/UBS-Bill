import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/qsr1.png";
import qsrbanner from "../../assets/OutletBaner/QSRP.jpg";

export default function Qsr() {
  return (
    <div>
      <style>{`
        .highlights-section3 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${qsrbanner}) center center;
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
            <h2>Simplify Orders, Speed Up Service.</h2>
            <p className="highlight-subtitle">
              Power your quick service restaurant with fast, reliable billing software built for peak efficiency.
            </p>
          </div>
        </div>
      </div>

      <Template
        header="QSR"
        imageOne={BakeryImg}
        altOne="AI Collaboration"
        content={`Our QSR billing solution is designed to match the fast-paced nature of quick service environments — delivering speed, accuracy, and convenience at every step. From single-counter kiosks to high-traffic outlets, our platform ensures rapid order processing, streamlined payments, and real-time reporting.

Optimize peak-hour performance with touch-friendly POS, kitchen display integration, and queue management tools. With automated combos, customizable menus, and smart modifiers, order accuracy and upselling become effortless.

Manage dine-in, takeaway, and online orders from one centralized system, with instant sync across devices and locations. Integrated inventory and shift-wise tracking reduce waste and maximize efficiency.`}
      />
    </div>
  );
}
