import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/fc.png"
import fowBanner from "../../assets/OutletBaner/foodTruck.jpg"

export default function Fow() {
  return (
    <div>
            <style>{`
        .highlights-section7 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${fowBanner}) center center;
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
      <div className="highlights-section7">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Billing on the Move</h2>
            <p className="highlight-subtitle">
              Run your food truck business with mobile-friendly billing that’s as flexible as you are.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food On Wheels"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="We empower mobile food businesses with smart technology that moves with them. Our Food on Wheels solutions are crafted for food trucks, pop-up stalls, and mobile kitchens — enabling seamless operations whether you're parked at festivals, markets, or busy street corners.

From order-taking and digital invoicing to real-time inventory tracking and offline billing support, our platform ensures smooth service on the go. With GPS-based reporting, route optimization tools, and integrated payment options, you can manage your mobile kitchen from anywhere."
      />
    </div>
  );
}
