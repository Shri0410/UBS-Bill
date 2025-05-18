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
<<<<<<< HEAD
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
=======
                      url(${restaurantBanner}) center center;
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
Power your restaurant with a billing system that supports dine-in, takeaway, and online orders in one place. Manage tables, menus, KOTs (Kitchen Order Tickets), and waiter performance from a sleek interface.

Enable fast order input, split billing, and modifier support for special requests. With live table tracking and kitchen coordination, turnaround times improve significantly.

The platform also manages supplier purchases, recipe costing, and real-time inventory deduction — helping you control costs and avoid stockouts.
"
      />
    </div>
  );
}
