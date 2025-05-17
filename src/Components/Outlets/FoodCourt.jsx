import React from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/fc.png"
import fcourtBanner from "../../assets/OutletBaner/foodCourt.jpg"

export default function FoodCourt() {
  return (
    <div>
        <style>{`
        .highlights-section5 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${fcourtBanner}) center center;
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
      <div className="highlights-section5">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>One Platform, Multiple Counters.</h2>
            <p className="highlight-subtitle">
              Streamline billing across vendors in your food court with unified, easy-to-use software.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food Court Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content="We partner with food courts to unify operations across multiple counters, streamline billing, and enhance customer experience. Our tailored software solutions ensure real-time kitchen coordination, smart inventory tracking, and centralized control — helping food courts operate efficiently while boosting overall performance."
      />

    </div>
  );
}
