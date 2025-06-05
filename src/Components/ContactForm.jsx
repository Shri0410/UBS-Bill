import React, { useState } from "react";
import "./ContactForm.css";
import demoImage from "../assets/demo-image.png";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    owner: "",
    restaurant: "",
    email: "",
    mobile: "",
    address: "",
  });

  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "owner") {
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
    const response = await fetch("http://localhost:8080/api/submit-form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setShowToast(true);
      setFormData({
        owner: "",
        restaurant: "",
        email: "",
        mobile: "",
        address: "",
      });

      setTimeout(() => setShowToast(false), 2500);
    } else {
      alert("Submission failed.");
    }
  } catch (err) {
    alert("Server error. Please try again later.");
    console.error(err);
  }
};

  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        {/* Image Section */}
        <div className="contact-image-section">
          <img src={demoImage} alt="Request Demo" />
        </div>

        {/* Form Section */}
        <div className="contact-form-section">
          <h3 className="contact-title">Request Free Demo</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="owner"
              placeholder="Owner Name"
              value={formData.owner}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="restaurant"
              placeholder="Restaurant Name"
              value={formData.restaurant}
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

            <div className="contact-mobile-group">
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="text"
              name="address"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-btn">
              Submit
            </button>
          </form>
        </div>
      </div>

      {showToast && (
        <div className="toast-success">
          ✅ Demo request submitted successfully!
        </div>
      )}
    </div>
  );
}
