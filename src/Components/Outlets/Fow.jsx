import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/fc.png"
import fowBanner from "../../assets/OutletBaner/foodTruck.jpg"

export default function Fow() {
  return (
    <div>
            <style>{`
        .highlights-section7 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${fowBanner}) center center;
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
      <div className="highlights-section7">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Billing on the Move</h2>
            <p className="highlight-subtitle">
              Run your food truck business with mobile-friendly billing that’s as flexible as you are.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food On Wheels"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Our billing software for food trucks is optimized for mobility and speed. Whether you're parked at a festival or on a rotating route, manage orders, inventory, and payments on-the-go with a compact, cloud-based solution.

Accept orders quickly through touchscreen POS, digital wallets, and QR payments. Auto-calculate taxes, customize daily menus, and track sales — even in low-connectivity zones using offline sync features.

Monitor ingredient usage, manage batch prep, and generate daily performance reports without needing extra staff or hardware.
From single-truck startups to expanding fleets, our system grows with you — enabling consistency, speed, and customer satisfaction on every street."
      />
    </div>
  );
}
