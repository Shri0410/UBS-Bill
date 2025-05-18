import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/bakery.png"
import bakerybanner from "../../assets/OutletBaner/BakeryBanner.jpg"


export default function Bakery() {
  return (
    <div>
      <style>{`
        .highlights-section9 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${bakerybanner}) center center;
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
      <div className="highlights-section9">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Bake Profit into Every Sale</h2>
            <p className="highlight-subtitle">
              Effortless billing and inventory management designed to keep your bakery running smoothly and customers coming back.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Bakery Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Our bakery billing system is crafted for daily production and walk-in sales. Manage pre-orders, display items, combo packs, and real-time inventory from a single dashboard.

Generate invoices for custom cakes, handle advance payments, and sync kitchen prep with order schedules. The POS supports barcode scanning, quick item search, and customer loyalty modules.

Track ingredient use at recipe level, monitor shelf life, and reduce waste with auto stock alerts. Whether you're selling over the counter or fulfilling online orders, our system keeps everything in sync.

Perfect for artisanal bakeries, patisseries, and growing franchises, this software blends precision with efficiency — just like your baked goods."
      />
    </div>
  );
}
