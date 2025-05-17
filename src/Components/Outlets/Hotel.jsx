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
                      url(${HotelBanner}) center center;
          background-size: cover;
          width: 100%;
          height: 250px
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
          color: white;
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

Manage room bookings, availability, and guest profiles with ease. Automate billing, enable online reservations, and integrate restaurant or room service orders into one centralized system.

Real-time updates across departments ensure efficient coordination between front office, kitchen, and housekeeping, reducing delays and improving guest satisfaction."
      />
    </div>
  );
}
