import React, { useEffect, useState } from "react";
import axios from "axios";
import "./EnquiryPopup.css";
import { CgClose } from "react-icons/cg";

const EnquiryPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupClosed, setPopupClosed] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    enquiry: "",
  });


  useEffect(() => {
    const popupShown = localStorage.getItem("enquiryPopupShown");

    if (!popupShown && !popupClosed) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        localStorage.setItem("enquiryPopupShown", "true");
      }, 1000); 
 
      return () => clearTimeout(timer);
    }
  }, [popupClosed]);

  const handleClose = () => {
    setShowPopup(false);
    setPopupClosed(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const regex = /^[A-Za-z\s]*$/;
      if (!regex.test(value)) return;
    }

    if (name === "mobile") {
      const regex = /^[0-9]{0,10}$/;
      if (!regex.test(value)) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/enquiry", formData);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        enquiry: "",
      });

      setShowSuccessPopup(true);

      setTimeout(() => {
        setShowSuccessPopup(false);
        setShowPopup(false);
        setPopupClosed(true);
      }, 2000);
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Failed to submit enquiry. Please try again later.");
    }
  };

  return (
    <>
      {showPopup && (
        <div className="Enquiry-popup-overlay">
          <div className="Enquiry-popup-box">
            <button
              type="button"
              className="close-btn"
              onClick={handleClose}
              aria-label="Close"
            >
              <CgClose />
            </button>
            <h3>Enquiry Form</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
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
                type="text"
                name="enquiry"
                placeholder="Inquiry"
                value={formData.enquiry}
                onChange={handleChange}
                required
              />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      )}

      {showSuccessPopup && (
        <div className="Enquiry-popup-overlay">
          <div className="success-popup">
            <h3>Thank you!</h3>
            <p>Your enquiry has been submitted successfully.</p>
          </div>
        </div>
      )}
    </>
  );
};

export default EnquiryPopup;
