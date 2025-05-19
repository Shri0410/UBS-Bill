import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/ice1.png"
import iceBanner from "../../assets/OutletBaner/ice.png"

export default function Icecreame() {
  return (
    <div>
            <style>{`
        .highlights-section8 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${iceBanner}) center center;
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
      <div className="highlights-section8">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Scoop, Serve, and Settle with Ease</h2>
            <p className="highlight-subtitle">
              Delight customers and simplify billing with a system designed for frozen treats and sweet indulgences.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Icereams And Deserts"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Serve sweetness with speed using a billing solution made for ice cream and dessert parlours. Handle custom scoops, toppings, sizes, and combos with just a few taps — all while tracking stock in real time.

Designed for quick service and high personalization, the system supports drag-and-drop modifiers, GST-ready invoices, and flexible billing options like dine-in, takeaway, and delivery.

Monitor bestsellers, set up loyalty offers, and view hourly sales trends with ease. Our platform also manages batch tracking for frozen stock, expiry dates, and wastage control.

Whether you run a single outlet or a dessert chain, our software helps you serve more smiles, faster and smarter."
      />
    </div>
  );
}
