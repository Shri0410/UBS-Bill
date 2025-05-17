import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/ice.png"
import iceBanner from "../../assets/OutletBaner/icecream1.jpg"

export default function Icecreame() {
  return (
    <div>
            <style>{`
        .highlights-section8 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${iceBanner}) center center;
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
        content="Delight your customers and simplify your operations with our tailored software for ice cream parlors and dessert lounges. From managing scoops to sundaes, cakes to cold coffees — we streamline every aspect of your sweet business.

Our intuitive POS system ensures lightning-fast billing with support for combo offers, seasonal discounts, and multi-flavor customization. Real-time inventory tracking helps you monitor stock for perishables like dairy and toppings, while automated reports give insights into bestsellers and peak hours."
      />
    </div>
  );
}
