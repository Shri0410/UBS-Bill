import "./Career.css";
import bannerImage from "../assets/career.png";
import formSideImage from "../assets/jobApply.png";

import { useState } from "react";

const Career = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    currentAddress: "",
    permanentAddress: "",
    jobRole: "",
    resume: null,
    coverLetter: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      if (files[0] && files[0].type === "application/pdf") {
        setFormData({ ...formData, resume: files[0] });
      } else {
        alert("Only PDF files are allowed!");
        e.target.value = null;
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    const {
      firstName,
      lastName,
      mobile,
      email,
      currentAddress,
      permanentAddress,
      jobRole,
      resume,
      coverLetter,
    } = formData;

    if (
      !firstName ||
      !lastName ||
      !mobile ||
      !email ||
      !currentAddress ||
      !permanentAddress ||
      !jobRole ||
      !resume ||
      !coverLetter
    ) {
      alert("All fields are required.");
      return false;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert("Mobile number must be 10 digits.");
      return false;
    }

    if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      alert("Enter a valid email address.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const form = new FormData();
    for (let key in formData) {
      form.append(key, formData[key]);
    }

    try {
      const res = await fetch("http://localhost:5000/api/career", {
        method: "POST",
        body: form,
      });

      if (res.ok) {
        setShowPopup(true);
        setTimeout(() => setShowPopup(false), 3000);
        setFormData({
          firstName: "",
          lastName: "",
          mobile: "",
          email: "",
          currentAddress: "",
          permanentAddress: "",
          jobRole: "",
          resume: null,
          coverLetter: "",
        });
      } else {
        alert("Submission failed.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <>
      <div className="career-banner">
        <img src={bannerImage} alt="Career Banner" />
      </div>

      <div className="career-content">
        <div className="career-wrapper">
          <div className="career-image">
            <img src={formSideImage} alt="Job Apply Side" />
          </div>

          <div className="career-form-section">
            <form className="career-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email ID"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="currentAddress"
                placeholder="Current Address"
                value={formData.currentAddress}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="permanentAddress"
                placeholder="Permanent Address"
                value={formData.permanentAddress}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="jobRole"
                placeholder="Job Applying For"
                value={formData.jobRole}
                onChange={handleChange}
                required
              />
              <input
                type="file"
                name="resume"
                accept=".pdf"
                onChange={handleChange}
                required
              />
              <textarea
                name="coverLetter"
                placeholder="Cover Letter"
                value={formData.coverLetter}
                onChange={handleChange}
                rows="4"
                required
              />
              <button type="submit">Submit Application</button>
            </form>
          </div>
        </div>
      </div>

      <div className={`career-popup ${showPopup ? "show" : ""}`}>
        Application submitted successfully!
      </div>
    </>
  );
};

export default Career;
