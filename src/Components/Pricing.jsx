import React, { useState } from "react";
import "./Pricing.css";
import demoImage from "../assets/demo-image.png";
import BillingForm from "./Payment"; // Import the popup component
import RenewForm from "./RenewForm"; // New popup for Renew
import billingImage from "../assets/billing.jpg";


const Pricing = () => {
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [showRenewPopup, setShowRenewPopup] = useState(false);

  const handleOpenPaymentPopup = () => setShowPaymentPopup(true);
  const handleClosePaymentPopup = () => setShowPaymentPopup(false);

  const handleOpenRenewPopup = () => setShowRenewPopup(true);
  const handleCloseRenewPopup = () => setShowRenewPopup(false);

  return (
    <div className="pricing-page">
      <div
        className="highlights-section2"
        style={{
          backgroundImage: `linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)), url(${billingImage})`,
          backgroundAttachment: "fixed",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>We want your restaurant to be profitable</h2>
            <p className="highlight-subtitle">
              Flexible and affordable pricing. Made for every growing business.
            </p>
          </div>
        </div>
      </div>
      <div className="pricing-section">
        <div className="pricing-header">
          <h2>Our Pricing</h2>
        </div>

        <div className="pricing-columns">
          <div className="pricing-column">
            <div className="pricing-content">
              <h3>First Year</h3>
              <ul>
                <li>KOT Based Billing</li>
                <li>Quick Billing</li>
                <li>Cloud-based Billing</li>
                <li>Menu Management</li>
                <li>Inventory Management</li>
                <li>Mobile, Tablet, Desktop Support</li>
                <li>Technical Support 24X7</li>
              </ul>
              <p className="price">₹19,999*</p>
              <p className="note">
                First year/per outlet charges *including GST
              </p>
              <button
                className="pricing-button"
                onClick={handleOpenPaymentPopup}
              >
                Pay Now
              </button>
            </div>
          </div>

          <div className="pricing-column">
            <div className="pricing-content">
              <h3>Annual Renewal</h3>
              <ul>
                <li>KOT Based Billing</li>
                <li>Quick Billing</li>
                <li>Cloud-based Billing</li>
                <li>Menu Management</li>
                <li>Inventory Management</li>
                <li>Mobile, Tablet, Desktop Support</li>
                <li>Technical Support 24X7</li>
              </ul>
              <p className="price">₹7,499*</p>
              <p className="note">
                Year/per outlet charges for renewal *including GST
              </p>
              <button className="pricing-button" onClick={handleOpenRenewPopup}>
                Renew
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="contact-page">
        <div className="con-container">
          <div className="form-container">
            <h3 className="form-heading">Request Free Demo</h3>
            <form className="demo-form">
              <input type="text" placeholder="Restaurant Name" required />
              <input type="text" placeholder="Owner Name" required />
              <input type="email" placeholder="Email" required />

              <div className="mobile-group">
                <select required>
                  <option value="+91">INDIA (+91)</option>
                  <option value="+1">USA (+1)</option>
                  <option value="+44">UK (+44)</option>
                </select>
                <input type="tel" placeholder="Owner Mobile" required />
              </div>

              <input type="text" placeholder="Enter city" required />
              <input type="text" placeholder="Enter Address" required />

              <button className="proceed-payment-button">Submit</button>
            </form>
          </div>

          <div className="image-container">
            <img src={demoImage} alt="Request Demo" />
          </div>
        </div>
      </div>
      {/* Payment Popup Component */}

        <BillingForm
          open={showPaymentPopup}
          onClose={handleClosePaymentPopup}
        />
        <RenewForm open={showRenewPopup} onClose={handleCloseRenewPopup} />{" "}
    </div>
  );
};

export default Pricing;
