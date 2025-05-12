import React, { useState } from 'react';
import './BillingForm.css';

const Payment = ({ onNext }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    restaurantName: '',
    address: '',
    city: '',
    state: '',
    pin: '',
    gst: '',
    discountCode: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    onNext(formData);
  };

  return (
    <div className="billing-form">
      <h3>Payment</h3>
      <p>Secure Payment</p>
      <h4>Billing Info</h4>
      {Object.keys(formData).map((key) => (
        <input
          key={key}
          type="text"
          name={key}
          placeholder={
            key === 'gst'
              ? 'GST (Optional)'
              : key === 'discountCode'
              ? 'Discount Code'
              : key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())
          }
          value={formData[key]}
          onChange={handleChange}
        />
      ))}
      <button onClick={handleNext}>Next</button>
    </div>
  );
};

export default Payment;