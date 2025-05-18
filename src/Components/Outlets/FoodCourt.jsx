import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/fc.png"
import fcourtBanner from "../../assets/OutletBaner/foodCourt.jpg"

export default function FoodCourt() {
  return (
    <div>
        <style>{`
        .highlights-section5 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${fcourtBanner}) center center;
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
      <div className="highlights-section5">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>One Platform, Multiple Counters.</h2>
            <p className="highlight-subtitle">
              Streamline billing across vendors in your food court with unified, easy-to-use software.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food Court Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Designed for multi-brand, high-footfall environments, our food court billing solution simplifies billing and operations across multiple stalls or outlets. Centralized reporting and customer-facing kiosks ensure a seamless experience for both staff and customers.

Enable individual stall management with separate logins, menus, and billing, while maintaining centralized oversight for admins. Our platform supports combo deals, dynamic pricing, and real-time sales tracking per counter.

Reduce wait times with self-ordering kiosks, QR codes, and digital queue systems — all synced with kitchen displays and order tracking screens. Integrated loyalty systems and feedback capture add value to customer engagement."
      />
    </div>
  );
}
