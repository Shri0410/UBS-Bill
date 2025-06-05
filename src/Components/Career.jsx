import "./Career.css";
import bannerImage from "../assets/career.png";
import formSideImage from "../assets/jobApply.png";
import { useState } from "react";

const Career = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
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
      const file = files[0];
      if (file && file.type === "application/pdf") {
        setFormData({ ...formData, resume: file });
      } else {
        alert("Only PDF files are allowed.");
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

  // Only alphabets for first and last name
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(firstName)) {
    alert("First name should contain only alphabets.");
    return false;
  }
  if (!nameRegex.test(lastName)) {
    alert("Last name should contain only alphabets.");
    return false;
  }

  // Only digits and exactly 10 digits for mobile
  if (!/^\d{10}$/.test(mobile)) {
    alert("Mobile number must be exactly 10 digits.");
    return false;
  }

  // Valid email format
  const emailRegex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    alert("Enter a valid email address.");
    return false;
  }

  return true;
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });

      const response = await fetch("http://localhost:8080/api/career", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (response.ok) {
        setShowPopup(true);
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

        setTimeout(() => setShowPopup(false), 3000);
      } else {
        alert(result.message || "Submission failed.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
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
            <form className="career-form" onSubmit={handleSubmit} encType="multipart/form-data">
              <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
              <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
              <input type="text" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email ID" value={formData.email} onChange={handleChange} required />
              <input type="text" name="currentAddress" placeholder="Current Address" value={formData.currentAddress} onChange={handleChange} required />
              <input type="text" name="permanentAddress" placeholder="Permanent Address" value={formData.permanentAddress} onChange={handleChange} required />
              <input type="text" name="jobRole" placeholder="Job Applying For" value={formData.jobRole} onChange={handleChange} required />
              <input type="file" name="resume" accept=".pdf" onChange={handleChange} required />
              <textarea name="coverLetter" placeholder="Cover Letter" value={formData.coverLetter} onChange={handleChange} rows="4" required />
              <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Submit Application"}
              </button>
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
