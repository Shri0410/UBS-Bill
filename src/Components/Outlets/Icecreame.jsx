import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/ice-cream.png"

export default function Icecreame() {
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
        header="Icereams And Deserts"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Delight your customers and simplify your operations with our tailored software for ice cream parlors and dessert lounges. From managing scoops to sundaes, cakes to cold coffees — we streamline every aspect of your sweet business.

Our intuitive POS system ensures lightning-fast billing with support for combo offers, seasonal discounts, and multi-flavor customization. Real-time inventory tracking helps you monitor stock for perishables like dairy and toppings, while automated reports give insights into bestsellers and peak hours."
      />
    </div>
  );
}
