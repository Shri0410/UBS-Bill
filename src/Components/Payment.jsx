import React, { useState } from "react";
import "./Payment.css";
import { CgClose } from "react-icons/cg";
import { PiLessThanLight } from "react-icons/pi";

const Payment = ({ open, onClose }) => {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  const MakePayment = async () => {
    try {
      const amount = 19999;
      const res = await fetch("http://localhost:8080/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name: `${formData.firstName} ${formData.lastName}`,
          amount,
        }),
      });

      const data = await res.json();
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        alert("Payment initiation failed");
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Payment failed. Try again.");
    }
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
        if (["phone", "salesPersonMobile", "pinCode", "existingCustomerMobile"].includes(name) && /^\d{0,10}$/.test(value)) {
          setFormData({ ...formData, [name]: value });
        }
        break;
      default:
        setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        {!showPopup ? (
          <>
            <div className="popup-header">
              <button className="close-btn" onClick={onClose}><CgClose /></button>
              <h2 className="billing-form-heading">Secure Payment</h2>
            </div>
            <form className="billing-form" onSubmit={handleSubmit}>
              <h3>Billing Information</h3>
              <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={(e) => restrictInput(e, "letters")} required />
              <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={(e) => restrictInput(e, "letters")} required />
              <select name="countryCode" value={formData.countryCode} onChange={(e) => restrictInput(e, "normal")} required>
                <option value="+91">India (+91)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
              </select>
              <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={(e) => restrictInput(e, "digits")} required />
              <input name="email" placeholder="Email" value={formData.email} onChange={(e) => restrictInput(e, "normal")} required />
              <input name="restName" placeholder="Restaurant Name" value={formData.restName} onChange={(e) => restrictInput(e, "normal")} required />
              <input name="restAdd" placeholder="Restaurant Address" value={formData.restAdd} onChange={(e) => restrictInput(e, "normal")} required />
              <input name="city" placeholder="City" value={formData.city} onChange={(e) => restrictInput(e, "letters")} required />
              <input name="state" placeholder="State" value={formData.state} onChange={(e) => restrictInput(e, "letters")} required />
              <input name="pinCode" placeholder="Pin Code" value={formData.pinCode} onChange={(e) => restrictInput(e, "digits")} required />
              <input name="gst" placeholder="GST (Optional)" value={formData.gst} onChange={(e) => restrictInput(e, "normal")} />
              <input name="discountCode" placeholder="Discount Code" value={formData.discountCode} onChange={(e) => restrictInput(e, "normal")} />

              <select name="referredBy" value={formData.referredBy} onChange={(e) => restrictInput(e, "normal")} required>
                <option value="" hidden>Where did you hear about us?</option>
                <option value="Sales Person">Sales Person</option>
                <option value="Existing Customer">Existing Customer</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Website">Website</option>
                <option value="other">Other</option>
              </select>

              {formData.referredBy === "Sales Person" && (
                <>
                  <input name="salesPersonName" placeholder="Sales Person Name" value={formData.salesPersonName} onChange={(e) => restrictInput(e, "letters")} required />
                  <input name="salesPersonRefId" placeholder="Sales Person Ref ID" value={formData.salesPersonRefId} onChange={(e) => restrictInput(e, "normal")} required />
                  <input name="salesPersonMobile" placeholder="Sales Person Mobile No" value={formData.salesPersonMobile} onChange={(e) => restrictInput(e, "digits")} required />
                </>
              )}

              {formData.referredBy === "Existing Customer" && (
                <>
                  <input name="existingCustomerName" placeholder="Customer Name" value={formData.existingCustomerName} onChange={(e) => restrictInput(e, "letters")} required />
                  <input name="existingCustomerStore" placeholder="Customer Store" value={formData.existingCustomerStore} onChange={(e) => restrictInput(e, "normal")} required />
                  <input name="existingCustomerMobile" placeholder="Customer Mobile" value={formData.existingCustomerMobile} onChange={(e) => restrictInput(e, "digits")} required />
                  <input name="existingCustomerEmail" placeholder="Customer Email" value={formData.existingCustomerEmail} onChange={(e) => restrictInput(e, "normal")} required />
                </>
              )}

              {formData.referredBy === "other" && (
                <input name="otherReferralDetails" placeholder="Other Referral Details" value={formData.otherReferralDetails} onChange={(e) => restrictInput(e, "normal")} required />
              )}

              <button className="next-button">Next</button>
            </form>
          </>
        ) : (
          <>
            <button className="back-button" onClick={() => setShowPopup(false)}>
              <PiLessThanLight /> Back
            </button>
            <div className="popup-header">
              <h3 className="popup-title">Payment</h3>
            </div>
            <div className="billing-summary-box">
              <p><strong>Billing Information</strong></p>
              <p>{formData.firstName} {formData.lastName}</p>
              <p>{formData.restAdd}, {formData.pinCode}</p>
              <p>{formData.restName}</p>
              {formData.gst && <p>GST No: {formData.gst}</p>}
              <button className="edit-button" onClick={() => setShowPopup(false)}>Edit</button>
            </div>
            <div className="button-wrapper">
              <button className="proceed-payment-button" onClick={MakePayment}>
                Proceed to Pay ₹19,999
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Payment;