import React, { useState } from "react";
import axios from "axios";
import "./sales.css";
import salesImage from "../../assets/salesperson.png";
import billingImage from "./Associate.png";
import { color } from "framer-motion";

const Sales = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    experience: "",
    about: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/api/sales", formData);
      console.log("Response:", response.data);
      alert("Sales enquiry submitted successfully!");

      // Reset form after submission
      setFormData({
        name: "",
        contact: "",
        email: "",
        experience: "",
        about: "",
      });
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div>
      {/* Background Banner Section */}
      <div
        className="highlights-section2"
        style={{
          backgroundImage: `linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)), url(${billingImage})`,
          backgroundAttachment: "fixed",
          height: "100%",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>Sales Partner</h2>
            <p className="highlight-subtitle">
              Join as a Sales Partner to earn by promoting and selling our solutions in your network.
            </p>
          </div>
        </div>
      </div>

      {/* Sales Form and Info Section */}
      <div className="sales-page">
        <div className="sales-container">
          <div className="sales-content-section">
            <h2>Become a Sales Partner</h2>
            <p>
              Partnering with us means becoming part of a fast-growing, future-ready brand that values collaboration,
              innovation, and growth. As an associate, you gain access to a proven business model, comprehensive
              training, and ongoing support. Whether you're a seasoned sales expert or a B2B partner, we provide the
              tools, technology, and trust to help you thrive. Join us to build strong networks, earn competitive
              rewards, and make a meaningful impact in the food-tech and restaurant automation industry.
            </p>
          </div>

          <div className="sales-form-image-wrapper">
            {/* Form Section */}
            <div className="sales-form-section">
              <h3>Sales Person Form</h3>
              <form className="sales-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="contact"
                  placeholder="Contact"
                  value={formData.contact}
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
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="experience"
                >
                  <option value="">Experience Duration</option>
                  <option value="0-1">0-1</option>
                  <option value="1-3">1-3</option>
                  <option value="3-5">3-5</option>
                  <option value="5-7">5-7</option>
                  <option value="7+">7+</option>
                </select>
                <textarea
                  name="about"
                  placeholder="Tell us about yourself"
                  rows="4"
                  value={formData.about}
                  onChange={handleChange}
                ></textarea>
                <button type="submit">Submit</button>
              </form>
            </div>

            {/* Salesperson Image */}
            <div className="sales-image-section">
              <img src={salesImage} alt="Sales Person" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
