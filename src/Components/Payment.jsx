import React from "react";
import "./Payment.css";

const BillingForm = () => {
  return (
    <div style={{ maxWidth: "700px", justifyContent : "center"}}>
      <div className="billing-form-page">
        <div className="billing-form-container">
            <h2 className="billing-form-heading">Secure Payment</h2>
            <form className="billing-form">
              <h3 style={{ marginBottom: "10px" }}>Billing Info</h3>

              <input type="text" placeholder="First Name" required/>
              <input type="text" placeholder="Last Name" required/>

              <div className="billing-mobile-group">
                <select required>
                  <option value="+91">India (+91)</option>
                  <option value="+1">USA (+1)</option>
                  <option value="+44">UK (+44)</option>
                  <option value="+61">Australia (+61)</option>
                  <option value="+971">UAE (+971)</option>
                </select>
                <input type="tel" placeholder="Phone Number" required/>
              </div>

              <input type="email" placeholder="Email" required/>
              <input type="text" placeholder="Restaurant Name" required/>
              <input type="text" placeholder="Restaurant Address" required/>
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="State" required/>
              <input type="text" placeholder="Pin Code" required/>
              <input type="text" placeholder="GST (Optional)" />
              <input type="text" placeholder="Discount Code" required/>

              <button type="submit">Next</button>
            </form>
          </div>
        </div>
    </div>
  );
};

export default BillingForm;
