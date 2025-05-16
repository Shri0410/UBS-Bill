import React, { useState } from "react";
import "./Payment.css";
import { CgClose } from "react-icons/cg";
import { PiLessThanLight } from "react-icons/pi";
import axios from "axios";
import baseUrl from "../BaseUrls/Api";

const BillingForm = ({ open, onClose }) => {
  // ✅ Hooks must be at the top level
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    pinCode: "",
    restName: "",
    restAdd: "",
    gst: "",
    discountCode: "",
    countryCode: "+91",
  });

  const [showPopup, setShowPopup] = useState(false);

  // ✅ Only return null AFTER hooks
  if (!open) return null;

  // const baseUrl = "http://localhost:9000";

  //for Backend api testing

  // const handlePayment = async () => {
  //   try {
  //     const response = await axios.post(`${baseUrl}/paymentform/pay`, formData);
  //     console.log("Form submitted successfully:", response.data);
  //     alert("Form submitted successfully.");
  //   } catch (error) {
  //     console.error("Form submission error:", error);
  //     alert("Form submission failed.");
  //   }
  // };

  const handlePayment = async () => {
    try {
      // 1. Submit form data
      await axios.post(`${baseUrl}/paymentform/pay`, formData);

      // 2. Then initiate payments
      const { data } = await axios.post(`${baseUrl}/api/payment/initiate`, {
        amount: 1,
        userId: "123",
      });

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        alert("Invalid payment response.");
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    }
  };

  const restrictInput = (e, type) => {
    const { name, value } = e.target;
    if (type === "letters") {
      if (/^[A-Za-z\s]*$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      }
    } else if (type === "digits") {
      if (name === "phone" && /^\d{0,10}$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      } else if (name === "pinCode" && /^\d{0,6}$/.test(value)) {
        setFormData({ ...formData, [name]: value });
      } else if (
        name !== "phone" &&
        name !== "pinCode" &&
        /^\d*$/.test(value)
      ) {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const handleBack = () => setShowPopup(false);
  const handleEdit = () => setShowPopup(false);

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        {!showPopup ? (
          <div>
            <div className="popup-header">
              <button
                type="button"
                className="close-btn"
                onClick={onClose}
                aria-label="Close"
                style={{ top: "0px", right: "0px" }}
              >
                <CgClose />
              </button>
              <h2 className="billing-form-heading" style={{ paddingTop: "0" }}>
                Secure Payment
              </h2>
            </div>
            <form className="billing-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: "10px" }}>Billing Information</h3>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) => restrictInput(e, "letters")}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => restrictInput(e, "letters")}
                required
              />
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={(e) => restrictInput(e, "normal")}
                required
              >
                <option value="+91">India (+91)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
                <option value="+61">Australia (+61)</option>
                <option value="+971">UAE (+971)</option>
              </select>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => restrictInput(e, "digits")}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => restrictInput(e, "normal")}
                required
              />
              <input
                type="text"
                name="restName"
                placeholder="Restaurant Name"
                value={formData.restName}
                onChange={(e) => restrictInput(e, "normal")}
                required
              />
              <input
                type="text"
                name="restAdd"
                placeholder="Restaurant Address"
                value={formData.restAdd}
                onChange={(e) => restrictInput(e, "normal")}
                required
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={(e) => restrictInput(e, "letters")}
                required
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={(e) => restrictInput(e, "letters")}
                required
              />
              <input
                type="text"
                name="pinCode"
                placeholder="Pin Code"
                value={formData.pinCode}
                onChange={(e) => restrictInput(e, "digits")}
                required
              />
              <input
                type="text"
                name="gst"
                placeholder="GST (Optional)"
                value={formData.gst}
                onChange={(e) => restrictInput(e, "normal")}
              />
              <input
                type="text"
                name="discountCode"
                placeholder="Discount Code"
                value={formData.discountCode}
                onChange={(e) => restrictInput(e, "normal")}
              />
              <select
                name="referredBy"
                value={formData.referredBy}
                onChange={(e) => restrictInput(e, "normal")}
                required
              >
                <option value="Where did you hear about us?" disabled>
                  Where did you hear about us?
                </option>
                <option value="Sales Person">Sales Person</option>
                <option value="Existing Customer">Existing Customer</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Website">Website</option>
                <option value="None of these">None of these</option>
              </select>

              <button className="next-button">Next</button>
            </form>{" "}
          </div>
        ) : (
          <>
            <button className="back-button" onClick={handleBack}>
              <PiLessThanLight /> Back
            </button>
            <div className="popup-header">
              <h3 className="popup-title">Payment</h3>
            </div>
            <div className="billing-summary-box">
              <p>
                <strong>Billing Information</strong>
              </p>
              <p>
                {formData.firstName} {formData.lastName}
              </p>
              <p>{formData.restAdd}</p>
              <p>{formData.pinCode}</p>
              <p>{formData.restName}</p>
              {formData.gst && (
                <p>
                  GST No: <strong>{formData.gst}</strong>
                </p>
              )}
              <button className="edit-button" onClick={handleEdit}>
                Edit
              </button>
            </div>
            <div className="button-wrapper">
              <button
                className="proceed-payment-button"
                onClick={handlePayment}
              >
                Proceed to Pay
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BillingForm;
