import React, { useState } from "react";
import Template from "./Template";
import BakeryImg from "../../assets/outlets/flaticons/foodchain.png"
import fcBanner from "../../assets/OutletBaner/foodChain.jpg"

export default function FoodChain() {
    const [showPopup, setShowPopup] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [formData, setFormData] = useState({
      restaurantName: "",
      contactNumber: "",
      email:"",
      ownerName: "",
      restaurantAddress: ""
    });
  
    const handleButtonClick = () => {
      setShowPopup(true);
      setFormSubmitted(false);
    };
  
    const handleClose = () => {
      setShowPopup(false);
      setFormData({
        restaurantName: "",
        contactNumber: "",
        email:"",
        ownerName: "",
        restaurantAddress: ""
      });
      setFormSubmitted(false);
    };
  
    const handleChange = (e) => {
      const { name, value } = e.target;
  
      // Validation rules
      if (name === "ownerName") {
        // Only allow letters and spaces
        if (!/^[a-zA-Z\s]*$/.test(value)) return;
      }
  
      if (name === "contactNumber") {
        // Only allow digits and limit to 10 characters
        if (!/^\d*$/.test(value) || value.length > 10) return;
      }
  
      setFormData({ ...formData, [name]: value });
    };
  
    const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await fetch('http://localhost:8080/api/food-chain/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      setFormSubmitted(true);
    } else {
      const errorData = await response.json();
      alert(`Failed to submit: ${errorData.error}`);
    }
  } catch (err) {
    console.error('Error submitting form:', err);
    alert('Server error occurred. Please try again later.');
  }
};

  
  
  return (
    <div>
            <style>{`
        .highlights-section6 {
          background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                      url(${fcBanner}) center center;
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
           .popup-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100vw; height: 100vh;
          background-color: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .popup-content {
          background: #fff;
          padding: 25px;
          border-radius: 10px;
          width: 90%;
          max-width: 500px;
          position: relative;
        }

        .popup-content h3 {
          margin-top: 0;
        }

        .popup-content label {
          display: block;
          margin-top: 10px;
          font-weight: 500;
        }

        .popup-content input,
        .popup-content textarea {
          width: 100%;
          padding: 12px;
          margin-top: 5px;
          border: 1px solid #ccc;
          border-radius: 6px;
          background-color : white;
          color : black;
        }

        .popup-content button {
          margin-top: 15px;
          padding: 10px 20px;
          background-color: rgb(255, 255, 255);
          border: 1px solid black;
          color: black;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .popup-content button:hover {
           background-color: rgb(6, 138, 10);
        }
        .popup-content .close-btn {
          background-color: white;
          color: black;
          border: 1px solid #ccc;
          padding: 10px 16px;
          font-size: 20px;
          font-weight: bold;
          line-height: 1;
          border-radius: 50%;
          margin-left: 15px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .popup-content .close-btn:hover {
          background-color: #eee;
        }
      `}</style>
            {/* Highlight Section */}
      <div className="highlights-section6">
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Bill Smarter, Grow Faster.</h2>
            <p className="highlight-subtitle">
              Standardize billing across all locations and gain real-time insights to scale your food chain effortlessly.
            </p>
          </div>
        </div>
      </div>
      <Template
        header="Food Chain Management"
        imageOne={BakeryImg}
        altOne="Food Court Management"
        content={`Our solutions for food chains help unify operations across multiple outlets, ensuring consistent service, centralized control, and enhanced decision-making. With integrated billing, inventory, and analytics, we empower brands to scale efficiently and maintain operational excellence across all branches.

From quick-service restaurants to multi-location dine-in chains, we streamline kitchen workflows, enable real-time stock visibility, and improve turnaround time. Franchise-ready features allow flexible branding with a shared backend system.

Gain access to role-based dashboards, loyalty programs, supplier coordination, and smart performance reports — all from a single interface. Whether it's order syncing, recipe-level tracking, or chain-wide pricing updates, we make managing food chains simpler, smarter, and scalable.`}
        onButtonClick={handleButtonClick}

      />

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            {!formSubmitted ? (
              <form onSubmit={handleSubmit}>
                <h3>Book a Demo</h3>

                <input
                  type="text"
                  name="ownerName"
                  placeholder="Owner Name"
                  value={formData.ownerName}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="restaurantName"
                  placeholder="Restaurant Name"
                  value={formData.restaurantName}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />


                <input
                  type="tel"
                  name="contactNumber"
                  placeholder="Mobile Number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="restaurantAddress"
                  rows="3"
                  placeholder="Enter Address"
                  value={formData.restaurantAddress}
                  onChange={handleChange}
                  required
                />

              <div style={{ display: "flex", justifyContent: "center" }}>
                <button type="submit">Submit</button>
                <button type="button" onClick={handleClose} className="close-btn">×</button>
              </div>
              </form>
            ) : (
              <div style={{ textAlign: "center" }}>
                <h3>Thank you for contacting!</h3>
                <p>We will get back to you soon.</p>
                <button onClick={handleClose}>Close</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
