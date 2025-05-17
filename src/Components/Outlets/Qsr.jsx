import React from "react";
import Template from "./Template";
<<<<<<< HEAD
import BakeryImg from "../../assets/outlets/flaticons/qsr1.png";
=======
import BakeryImg from "../../assets/qsrD.png";
>>>>>>> c3018ac35cf12b1b9e9c77ae51e56962bf5b41f4

export default function Qsr() {
  return (
    <div>
      <style>{`
        .highlights-section3 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url("/src/assets/OutletBaner/QSRP.jpg") center center;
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
          margin-bottom: 1px;
        }

        .highlight-subtitle {
          font-size: 20px;
        }
      `}</style>

      {/* Highlight Section */}
      <div className="highlights-section3">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Simplify Orders, Speed Up Service.</h2>
            <p className="highlight-subtitle">
              Power your quick service restaurant with fast, reliable billing software built for peak efficiency.            
            </p>
          </div>
        </div>
      </div>

      <Template
        header="QSR"
        imageOne={BakeryImg}
        altOne="AI Collaboration"
        content="As strategic partners, we collaborate closely with clients, aligning our expertise with their goals. Through tailored solutions and open communication, we go beyond expectations, delivering innovative results and lasting value."
      />
    </div>
  );
}
