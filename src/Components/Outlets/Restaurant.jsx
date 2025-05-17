import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/Rest.png"
import restaurantBanner from "../../assets/OutletBaner/restaurant.jpg";

export default function Restaurant() {
  return (
    <div>
            <style>{`
        .highlights-section10 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${restaurantBanner}) center center;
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
      <div className="highlights-section10">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Serve Faster, Bill Smarter</h2>
            <p className="highlight-subtitle">
              Streamline your restaurant’s billing process with our easy-to-use software — from table orders to takeaway.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Restaurant Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="Streamline your restaurant’s front and back operations with our comprehensive Restaurant Management Software. Designed for dine-in, takeaway, and delivery formats, it simplifies everything from table bookings and order taking to kitchen coordination and billing.

Boost your service efficiency with smart POS integration, real-time KOT updates, digital menus, and QR-based ordering. Manage your inventory, suppliers, and recipe costing with precision — ensuring you minimize wastage and maximize profit margins."
      />
    </div>
  );
}
