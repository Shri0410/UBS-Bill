import React, { useState } from 'react';
import './b2bpartner.css';
import partnerImage from '../../assets/b2bperson2.png';
import billingImage from './Associate.png';
import axios from 'axios';

const B2BPartner = () => {
  const [formData, setFormData] = useState({
    ownerName: '',
    companyName: '',
    companyAddress: '',
    companyLocation: '',
    companyEmail: '',
    officialNumber: '',
    attachmentLink: '',
    partnershipGoals: ''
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
      // eslint-disable-next-line no-unused-vars
      const res = await axios.post('http://localhost:8080/api/b2b', formData);
      alert('B2B Partnership form submitted successfully!');
      setFormData({
        ownerName: '',
        companyName: '',
        companyAddress: '',
        companyLocation: '',
        companyEmail: '',
        officialNumber: '',
        attachmentLink: '',
        partnershipGoals: ''
      });
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('Submission failed. Please try again.');
    }
  };

  return (
    <div className="b2b-partner-page">
      <div className="highlights-section2" style={{
        backgroundImage: `linear-gradient(rgba(65, 65, 65, 0.6), rgba(127, 127, 127, 0.3)), url(${billingImage})`,
        height: "100%",
        backgroundAttachment: "fixed",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}>
        <div className="highlights-container">
          <div className="highlight-text">
            <h2>B2B Partner</h2>
            <p className="highlight-subtitle">
              Partner with us to grow your business through trusted tech solutions and mutual success.
            </p>
          </div>
        </div>
      </div>

      <div className="b2b-container">
        <div className="b2b-content-section">
          <h2>Become a B2B Partner</h2>
          <p>
            Join our network of trusted business partners and unlock new growth opportunities.
            As a B2B partner, you'll gain access to exclusive benefits, priority support,
            and collaborative solutions designed to drive mutual success. Whether you're
            a supplier, distributor, or service provider, we offer tailored partnership
            programs that create value for both organizations.
          </p>
        </div>

        <div className="b2b-form-image-wrapper">
          <div className="b2b-form-section">
            <h3>B2B Partnership Form</h3>
            <form className="b2b-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="ownerName"
                placeholder="Owner Name"
                value={formData.ownerName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="companyAddress"
                placeholder="Company Address"
                value={formData.companyAddress}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="companyLocation"
                placeholder="Company Location"
                value={formData.companyLocation}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="companyEmail"
                placeholder="Company Email"
                value={formData.companyEmail}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="officialNumber"
                placeholder="Official Number"
                value={formData.officialNumber}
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
                name="partnershipGoals"
                placeholder="Describe your partnership goals"
                rows="4"
                value={formData.partnershipGoals}
                onChange={handleChange}
              ></textarea>
              <button type="submit">Submit</button>
            </form>
          </div>

          <div className="b2b-image-section">
            <img src={partnerImage} alt="B2B Partnership" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2BPartner;
