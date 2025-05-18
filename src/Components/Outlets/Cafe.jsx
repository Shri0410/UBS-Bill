import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/cafe.png"
import cafeBanner from "../../assets/OutletBaner/cafeBanner.jpg"

export default function Cafe() {
  return (
    <div>
      <style>{`
        .highlights-section11 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${cafeBanner}) center center;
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
      <div className="highlights-section11">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Brew, Serve, and Bill with Ease</h2>
            <p className="highlight-subtitle">
              Simplify your cafe’s billing and order management so you can focus on crafting the perfect cup every time.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Cafe Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Create a relaxed yet efficient customer experience with cafe billing software tailored for fast, frequent orders. Handle table service, counter billing, and takeaway seamlessly through an intuitive POS.

Support loyalty programs, coffee combos, and snack modifiers effortlessly. The system also manages shift timings, employee roles, and supplier restocking.

Get real-time reports on peak hours, item-wise sales, and inventory usage to make better decisions.

Perfect for indie cafes, chains, and kiosks, our solution ensures smooth operations behind every cup served.

Track stock levels of ingredients, monitor best-selling items, and get smart analytics to guide menu decisions. Our solution supports you in reducing wait times, minimizing waste, and delivering consistent service."
      />
    </div>
  );
}
