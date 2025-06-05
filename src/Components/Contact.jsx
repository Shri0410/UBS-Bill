import React, { useState } from "react";
import "./Contact.css";
import axios from "axios";
import ContactImage from "../assets/Contact5.png";
import demoImage from "../assets/demo-image.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    restaurantName: "",
    ownerName: "",
    email: "",
    countryCode: "+91",
    ownerMobile: "",
    city: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // restaurantName - allow letters, numbers, spaces
    if (!formData.restaurantName.trim()) {
      newErrors.restaurantName = "Restaurant Name is required";
    } else if (!/^[A-Za-z0-9\s]+$/.test(formData.restaurantName.trim())) {
      newErrors.restaurantName =
        "Restaurant Name can contain only letters, numbers, and spaces";
    }

    // ownerName - no numbers, only letters and spaces
    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.ownerName.trim())) {
      newErrors.ownerName =
        "Owner Name cannot contain numbers or special characters";
    }

    // email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Invalid email format";
    }

    // ownerMobile - only digits, max 10 digits
    if (!formData.ownerMobile.trim()) {
      newErrors.ownerMobile = "Owner Mobile is required";
    } else if (!/^\d{1,10}$/.test(formData.ownerMobile.trim())) {
      newErrors.ownerMobile =
        "Owner Mobile must contain only digits and max 10 digits";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For ownerMobile, restrict input to max 10 digits and digits only
    if (name === "ownerMobile") {
      if (!/^\d{0,10}$/.test(value)) {
        return;
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axios.post("http://localhost:8080/api/contact", formData);
      alert("Contact form submitted successfully!");
      setFormData({
        restaurantName: "",
        ownerName: "",
        email: "",
        countryCode: "+91",
        ownerMobile: "",
        city: "",
        address: "",
      });
      setErrors({});
    } catch (error) {
      alert("Submission failed. Please try again.");
      console.error(error);
    }
  };

  return (
    <>
      <div className="contact-top-image">
        <img src={ContactImage} alt="Contact Banner" />
      </div>
      <div className="contact-page">
        <div className="con-container">
          <div className="image-container">
            <img src={demoImage} alt="Request Demo" />
          </div>
          <div className="form-container">
            <form className="demo-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="restaurantName"
                placeholder="Restaurant Name"
                value={formData.restaurantName}
                onChange={handleChange}
                required
              />
              {errors.restaurantName && (
                <p className="error-message">{errors.restaurantName}</p>
              )}

              <input
                type="text"
                name="ownerName"
                placeholder="Owner Name"
                value={formData.ownerName}
                onChange={handleChange}
                required
              />
              {errors.ownerName && (
                <p className="error-message">{errors.ownerName}</p>
              )}

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {errors.email && <p className="error-message">{errors.email}</p>}

              <div className="mobile-group">
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  required
                >
                  <option value="+91">INDIA (+91)</option>
                  <option value="+1">USA (+1)</option>
                  <option value="+44">UK (+44)</option>
                </select>
                <input
                  type="tel"
                  name="ownerMobile"
                  placeholder="Owner Mobile"
                  value={formData.ownerMobile}
                  onChange={handleChange}
                  required
                />
              </div>
              {errors.ownerMobile && (
                <p className="error-message">{errors.ownerMobile}</p>
              )}

              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                required
              />
              {errors.city && <p className="error-message">{errors.city}</p>}

              <input
                type="text"
                name="address"
                placeholder="Enter Address"
                value={formData.address}
                onChange={handleChange}
                required
              />
              {errors.address && <p className="error-message">{errors.address}</p>}

              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
