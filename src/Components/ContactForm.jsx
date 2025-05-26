import React from "react";
import "./ContactForm.css";
import demoImage from "../assets/demo-image.png";

export default function ContactForm() {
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
          <form className="contact-form">
            <input type="text" placeholder="Restaurant Name" required />
            <input type="text" placeholder="Owner Name" required />
            <input type="email" placeholder="Email" required />

            <div className="contact-mobile-group">
              <select required>
                <option value="+91">INDIA (+91)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
              </select>
              <input type="tel" placeholder="Owner Mobile" required />
            </div>

            <input type="text" placeholder="Enter City" required />
            <input type="text" placeholder="Enter Address" required />

            <button type="submit" className="contact-btn">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}
