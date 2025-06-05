import React, { useState } from "react";
  import Template from "./Template";
  import BakeryImg from "../../assets/outlets/flaticons/ck1.png";
  import cktBanner from "../../assets/OutletBaner/cloudKitchen.jpg";

  export default function CloudKitchen() {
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

      // Validation for Owner Name - no digits allowed
      if (name === "ownerName") {
        if (/\d/.test(value)) return; // block input if digit found
      }

      // Validation for Contact Number - only digits allowed
      if (name === "contactNumber") {
        if (value && !/^\d*$/.test(value)  || value.length > 10) return; // block if not digit
      }

      setFormData({ ...formData, [name]: value });
    };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { ownerName, restaurantName, contactNumber, email, restaurantAddress } = formData;

    // Validate required fields
    if (!ownerName || !restaurantName || !contactNumber || !email || !restaurantAddress) {
      alert("Please fill all fields correctly.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/book-demo/cloud-kitchen", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        console.log("Data submitted successfully");
        setFormSubmitted(true);
      } else {
        const data = await response.json();
        console.error("Failed to submit:", data);
        alert("Failed to submit. Server error occurred.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error occurred. Please try again.");
    }
  };


    return (
      <div>
        <style>{`
          .highlights-section4 {
            background: linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)),
                        url(${cktBanner}) center center;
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
            .highlights-section4 {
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
            margin-left: 12px;
            margin-right: 5px
            cursor: pointer;
            transition: background-color 0.3s ease;
          }
          .popup-content .close-btn:hover {
            background-color: #eee;
          }
        `}</style>

        {/* Highlight Section */}
        <div className="highlights-section4">
          <div className="highlights-container">
            <div className="highlight-text">
              <h2>Smart Billing for Smart Kitchens</h2>
              <p className="highlight-subtitle">
                Optimize delivery operations and manage multi-brand menus with our seamless billing solution.
              </p>
            </div>
          </div>
        </div>

        {/* Template Component with Book a Demo button */}
        <Template
          header="Cloud Kitchen"
          imageOne={BakeryImg}
          altOne="AI Collaboration"
          content="Our cloud kitchen billing solution is built for delivery-first businesses, offering full control over multi-brand kitchens through one unified system. Manage virtual menus, delivery platforms, and shared inventory with real-time visibility and accuracy.

  Enable fast order flow with kitchen display systems, auto-order import from aggregators, and station-level order routing. Our software simplifies multi-brand management while ensuring each outlet maintains identity and efficiency.

  Track item-wise costs, batch-level prep, and wastage analytics to reduce overhead and enhance profitability. With integrated reporting and centralized pricing, managing a scalable, data-driven cloud kitchen becomes seamless."
          onButtonClick={handleButtonClick}
        />

        {/* Popup Modal */}
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-content">
              <button className="close-btn" onClick={handleClose} aria-label="Close popup">&times;</button>
              {!formSubmitted ? (
                <form onSubmit={handleSubmit}>
                  <h3>Book a Demo</h3>

                  <input
                    id="ownerName"
                    type="text"
                    name="ownerName"
                    placeholder="Owner Name"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                  />

                  <input
                    id="restaurantName"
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
                    id="contactNumber"
                    type="tel"
                    name="contactNumber"
                    placeholder="Mobile Number"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    id="restaurantAddress"
                    name="restaurantAddress"
                    rows="3"
                    placeholder="Enter Address"
                    value={formData.restaurantAddress}
                    onChange={handleChange}
                    required
                  />

                  <button type="submit">Submit</button>
                </form>
              ) : (
                <div className="thank-you-message">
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