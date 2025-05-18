import React, { useState } from "react";
import "./RenewForm.css";

const RenewForm = ({ open, onClose, onProceedToBilling }) => {
  const [otpVisible, setOtpVisible] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpStatus, setOtpStatus] = useState(null); // null, "success", or "error"
  const [email, setEmail] = useState("");
  const [custID, setCustID] = useState("");
  const [phone, setPhone] = useState("");

  // Refs for OTP inputs to auto-focus next
  const otpRefs = Array(6).fill().map(() => React.createRef());

  if (!open) return null;

  // Validation helpers
  const isCustIDValid = /^\d+$/.test(custID);
  const isPhoneValid = /^\d{10}$/.test(phone);
  const isEmailValid = /\S+@\S+\.\S+/.test(email);

  const handleVerifyClick = () => {
    if (!custID || !phone || !email) {
      alert("Please fill all fields before verification.");
      return;
    }
    if (!isCustIDValid) {
      alert("Customer ID should contain digits only.");
      return;
    }
    if (!isPhoneValid) {
      alert("Mobile number must be exactly 10 digits.");
      return;
    }
    if (!isEmailValid) {
      alert("Please enter a valid email address.");
      return;
    }
    setOtpVisible(true);
    setOtp(["", "", "", "", "", ""]);
    setOtpStatus(null);
    // Focus first OTP box on show
    setTimeout(() => otpRefs[0].current?.focus(), 0);
  };

  const handleOtpChange = (index, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      setOtpStatus(null);

      // Move focus forward if digit entered
      if (value && index < 5) {
        otpRefs[index + 1].current.focus();
      }
      // Move focus backward on backspace handled by input itself
    }
  };

  const handleCheckOtp = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp === "123456") {
      setOtpStatus("success");
    } else {
      setOtpStatus("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otpStatus === "success") {
      onClose();
      if (onProceedToBilling) onProceedToBilling();
    } else {
      alert("Please verify OTP correctly before submitting.");
    }
  };

  return (
    <div className="renew-popup-overlay">
      <div className="renew-popup-box">
        <div className="renew-popup-header">
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
          <h3 className="renew-form-heading">Renew Subscription</h3>
        </div>

        <form className="renew-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Existing Customer i'd"
            value={custID}
            onChange={(e) => {
              if (/^\d*$/.test(e.target.value)) setCustID(e.target.value);
            }}
            required
            name="custID"
          />
          <input
            type="text"
            placeholder="Mobile Number"
            value={phone}
            onChange={(e) => {
              if (/^\d*$/.test(e.target.value)) setPhone(e.target.value.slice(0, 10));
            }}
            maxLength={10}
            required
            name="phone"
          />
          <input
            type="email"
            placeholder="Email"
            required
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="button"
            className="verify-button"
            onClick={handleVerifyClick}
          >
            Verify
          </button>

          {otpVisible && (
            <div className="otp-section">
              <div className="otp-inputs-container">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    ref={otpRefs[idx]}
                    className={otpStatus === "error" ? "input-error" : ""}
                  />
                ))}
                <span className="otp-status-icon">
                  {otpStatus === "success" && (
                    <span className="green-check">&#10004;</span> // ✓
                  )}
                  {otpStatus === "error" && (
                    <span className="red-cross">&#10006;</span> // ✖
                  )}
                </span>
              </div>
              <button
                type="button"
                className="check-otp-button"
                onClick={handleCheckOtp}
                disabled={otp.some((d) => d === "")}
              >
                Check OTP
              </button>
            </div>
          )}

          {otpStatus === "success" && (
            <button type="submit" className="submit-button centered-button">
              Proceed To Pay
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default RenewForm;
