import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/hotel.png"
import HotelBanner from "../../assets/OutletBaner/hotelBanner.jpg"

export default function Hotel() {
  return (
    <div>
            <style>{`
        .highlights-section13 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${HotelBanner}) center center;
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
      <div className="highlights-section13">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Fast, Accurate Billing</h2>
            <p className="highlight-subtitle">
              Manage guest bills, room services, and multi-department charges effortlessly with our all-in-one billing solution.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Hotel Management"
        imageOne={BakeryImg}
        altOne="AI Collaboration"
        content="Our all-in-one Hotel Management Software is built to streamline operations across front desk, housekeeping, restaurant, and billing — providing guests with a seamless, luxurious experience from check-in to check-out.

Our hotel billing system unifies front-desk, restaurant, room service, and event billing into one seamless platform. Track guest bills, manage room-wise charges, and automate check-in/out settlements with ease.

Connect restaurant and spa services directly to room folios, support multiple tax brackets, and manage bulk bookings without confusion.

Handle multiple payment modes, automate invoicing, and access financial reports across departments instantly.

Ideal for boutique hotels and full-service properties, our solution brings operational clarity, guest satisfaction, and financial accuracy together under one roof.

"
      />
    </div>
  );
}
