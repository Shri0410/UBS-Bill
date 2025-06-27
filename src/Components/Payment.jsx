import React, { useState } from "react";
import "./Payment.css";
import { CgClose } from "react-icons/cg";
import { PiLessThanLight } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const BillingForm = ({ open, onClose }) => {
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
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
    referredBy: "",
    salesPersonName: "",
    salesPersonRefId: "",
    salesPersonMobile: "",
    existingCustomerName: "",
    existingCustomerStore: "",
    existingCustomerMobile: "",
    existingCustomerEmail: "",
    otherReferralDetails: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  if (!open) return null;

  const MakePayment = () => {
    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your Razorpay key
      amount: 19999, 
      currency: "INR",
      name: "Business Subscription",
      description: "Subscription Payment",
      handler: function (response) {
        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: "#3399cc",
      },
      method: {
        upi: true,
        card: true,
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const restrictInput = (e, type) => {
    const { name, value } = e.target;

    switch (type) {
      case "letters":
        if (/^[A-Za-z\s]*$/.test(value)) {
          setFormData({ ...formData, [name]: value });
        }
        break;
      case "digits":
        if (name === "phone" && /^\d{0,10}$/.test(value)) {
          setFormData({ ...formData, [name]: value });
        } else if (name === "pinCode" && /^\d{0,6}$/.test(value)) {
          setFormData({ ...formData, [name]: value });
        } else if (
          !["phone", "pinCode"].includes(name) &&
          /^\d*$/.test(value)
        ) {
          setFormData({ ...formData, [name]: value });
        }
        break;
      default:
        setFormData({ ...formData, [name]: value });
        break;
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
          <>
            <div className="popup-header">
              <button
                type="button"
                className="close-btn"
                onClick={onClose}
                aria-label="Close"
              >
                <CgClose />
              </button>
              <h2 className="billing-form-heading">Secure Payment</h2>
            </div>
            <form className="billing-form" onSubmit={handleSubmit}>
              <h3>Billing Information</h3>

              {/* Basic Fields */}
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

              {/* Optional Fields */}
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

              {/* Referral Source */}
              <select
                name="referredBy"
                value={formData.referredBy}
                onChange={(e) => restrictInput(e, "normal")}
                required
              >
                <option value="" disabled hidden>
                  Where did you hear about us?
                </option>
                <option value="Sales Person">Sales Person</option>
                <option value="Existing Customer">Existing Customer</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Website">Website</option>
                <option value="other">Other</option>
              </select>

              {/* Conditional Referral Fields */}
              {formData.referredBy === "Sales Person" && (
                <>
                  <input
                    type="text"
                    name="salesPersonName"
                    placeholder="Sales Person Name"
                    value={formData.salesPersonName}
                    onChange={(e) => restrictInput(e, "letters")}
                    required
                  />
                  <input
                    type="text"
                    name="salesPersonRefId"
                    placeholder="Sales Person Ref ID"
                    value={formData.salesPersonRefId}
                    onChange={(e) => restrictInput(e, "normal")}
                    required
                  />
                  <input
                    type="tel"
                    name="salesPersonMobile"
                    placeholder="Sales Person Mobile No"
                    value={formData.salesPersonMobile}
                    onChange={(e) => restrictInput(e, "digits")}
                    required
                  />
                </>
              )}

              {formData.referredBy === "Existing Customer" && (
                <>
                  <input
                    type="text"
                    name="existingCustomerName"
                    placeholder="Customer Name"
                    value={formData.existingCustomerName}
                    onChange={(e) => restrictInput(e, "letters")}
                    required
                  />
                  <input
                    type="text"
                    name="existingCustomerStore"
                    placeholder="Customer Store Name"
                    value={formData.existingCustomerStore}
                    onChange={(e) => restrictInput(e, "normal")}
                    required
                  />
                  <input
                    type="tel"
                    name="existingCustomerMobile"
                    placeholder="Customer Mobile No"
                    value={formData.existingCustomerMobile}
                    onChange={(e) => restrictInput(e, "digits")}
                    required
                  />
                  <input
                    type="email"
                    name="existingCustomerEmail"
                    placeholder="Customer Email"
                    value={formData.existingCustomerEmail}
                    onChange={(e) => restrictInput(e, "normal")}
                    required
                  />
                </>
              )}

              {formData.referredBy === "other" && (
                <input
                  name="otherReferralDetails"
                  placeholder="Please specify how you heard about us"
                  value={formData.otherReferralDetails}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      otherReferralDetails: e.target.value,
                    })
                  }
                  rows={3}
                  required
                />
              )}

              <button className="next-button">Next</button>
            </form>
          </>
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
              <button className="proceed-payment-button" onClick={MakePayment}>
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
