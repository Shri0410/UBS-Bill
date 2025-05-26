import React from 'react';
import './Contact.css';
import ContactImage from "../assets/Contact5.png";
import demoImage from '../assets/demo-image.png';

const Contact = () => {
  return (
    <>
      {/* Top Full-Width Image */}
      <div className="contact-top-image">
        <img src={ContactImage} alt="Contact Banner" />
      </div>

      {/* Contact Page Layout */}
      <div className="contact-page">
        <div className="con-container">
          
          {/* Image on the Right */}
          <div className="image-container">
            <img src={demoImage} alt="Request Demo" />
          </div>
          {/* Form on the Left */}
          <div className="form-container">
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

              <button type="submit">Submit</button>
            </form>
          </div>

        </div>
      </div>
    </>
  );
};

export default Contact;
