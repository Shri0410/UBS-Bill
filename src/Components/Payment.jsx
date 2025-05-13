import React, { useState } from "react";
import "./Payment.css";

const BillingForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    pinCode: "",
    restaurantName: "",
    restaurantAddress: "",
    gst: "",
    discountCode: "",
    countryCode: "+91"
  });

  const [showPopup, setShowPopup] = useState(false);

  // Restrict input based on type
 const restrictInput = (e, type) => {
  const { name, value } = e.target;

  if (type === "letters") {
    if (/^[A-Za-z\s]*$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    }
  } else if (type === "digits") {
    // Limit length for specific fields
    if (name === "phone" && /^\d{0,10}$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    } else if (name === "pinCode" && /^\d{0,6}$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    } else if (name !== "phone" && name !== "pinCode" && /^\d*$/.test(value)) {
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

  const handleBack = () => {
    setShowPopup(false); // Close popup, return to form
  };

  const handleEdit = () => {
    setShowPopup(false); // Allow user to edit the form again
  };

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      {!showPopup ? (
        <div className="billing-form-page">
          <div className="billing-form-container">
            <h2 className="billing-form-heading">Secure Payment</h2>
            <form className="billing-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: "10px" }}>Billing Info</h3>

              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={(e) => restrictInput(e, "letters")} required />
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={(e) => restrictInput(e, "letters")} required />

              
                <select name="countryCode" value={formData.countryCode} onChange={(e) => restrictInput(e, "normal")} required>
                  <option value="+91">India (+91)</option>
                  <option value="+1">USA (+1)</option>
                  <option value="+44">UK (+44)</option>
                  <option value="+61">Australia (+61)</option>
                  <option value="+971">UAE (+971)</option>
                </select>
                <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={(e) => restrictInput(e, "digits")} required />
              

              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={(e) => restrictInput(e, "normal")} required />
              <input type="text" name="restaurantName" placeholder="Restaurant Name" value={formData.restaurantName} onChange={(e) => restrictInput(e, "normal")} required />
              <input type="text" name="restaurantAddress" placeholder="Restaurant Address" value={formData.restaurantAddress} onChange={(e) => restrictInput(e, "normal")} required />
              <input type="text" name="city" placeholder="City" value={formData.city} onChange={(e) => restrictInput(e, "letters")} required />
              <input type="text" name="state" placeholder="State" value={formData.state} onChange={(e) => restrictInput(e, "letters")} required />
              <input type="text" name="pinCode" placeholder="Pin Code" value={formData.pinCode} onChange={(e) => restrictInput(e, "digits")} required />
              <input type="text" name="gst" placeholder="GST (Optional)" value={formData.gst} onChange={(e) => restrictInput(e, "normal")} />
              <input type="text" name="discountCode" placeholder="Discount Code" value={formData.discountCode} onChange={(e) => restrictInput(e, "normal")} />

              <button type="submit">Next</button>
            </form>
          </div>
        </div>
      ) : (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <button className="back-button" onClick={handleBack}>← Back</button>
            </div>

            <div className="popup-content">
              <h2>Billing Information Summary</h2>
              <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
              <p><strong>Phone:</strong> {formData.countryCode} {formData.phone}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Restaurant:</strong> {formData.restaurantName}</p>
              <p><strong>Address:</strong> {formData.restaurantAddress}</p>
              <p><strong>City/State:</strong> {formData.city}, {formData.state}</p>
              <p><strong>Pin Code:</strong> {formData.pinCode}</p>
              {formData.gst && <p><strong>GST:</strong> {formData.gst}</p>}
              {formData.discountCode && <p><strong>Discount Code:</strong> {formData.discountCode}</p>}
            </div>

            <div className="popup-footer">
              <button className="edit-button" onClick={handleEdit}>Edit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingForm;
