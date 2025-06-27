import React from "react";
import "./ReturnPolicy.css";
import Return from "../assets/Return1.png";

const ReturnPolicy = () => {
  return (
    <div className="return-policy-wrapper">
      <div className="banner-container">
        <img src={Return} alt="Return Policy Banner" className="banner-image" />
      </div>
    <div className="policy-container">
      <div className="return-policy-content">
        <h1>RETURN AND REFUND POLICY – UBS Bill</h1>

        <p>
          At UBS Bill, we strive to provide the highest quality of service and customer satisfaction.
          This Return & Refund Policy outlines the conditions under which refunds may be issued for subscriptions or services purchased through our platform.
        </p>

        <h2>Subscription Services</h2>
        <p>
          UBS Bill provides digital services on a subscription or prepaid basis. As such, our services are non-tangible and non-returnable, and thus not eligible for standard returns.
          However, we do offer refunds under specific, limited circumstances as described below.
        </p>

        <h2>Free Trial Period</h2>
        <p>
          If you are a new user, you may be eligible for a free trial period. During this trial, you may cancel your subscription at any time without incurring any charges.
          Once the trial period ends and payment is processed, standard refund conditions apply.
        </p>

        <h2>Eligibility for Refunds</h2>
        <ul>
          <li><strong>Duplicate Payment:</strong> Full refund if charged twice for the same service.</li>
          <li><strong>Service Not Delivered:</strong> If a paid feature was not provided due to a verified technical issue on our end.</li>
          <li><strong>Billing Error:</strong> If incorrect charges occurred due to technical or processing faults.</li>
        </ul>
        <p><strong>Note:</strong> Refund requests must be submitted within 7 days of the transaction date.</p>

        <h2>Non-Refundable Cases</h2>
        <ul>
          <li>Change of mind or dissatisfaction after service usage.</li>
          <li>Failure to cancel subscription before renewal.</li>
          <li>Violation of Terms and Conditions.</li>
          <li>Downtime due to client-side issues or third-party failures.</li>
          <li>Partial or non-usage of subscribed features.</li>
        </ul>

        <h2>Refund Process</h2>
        <p>To request a refund, send the following to our support team:</p>
        <ul>
          <li>Registered email address</li>
          <li>Transaction ID</li>
          <li>Date & amount of payment</li>
          <li>Reason for refund</li>
        </ul>
        <p>
          We will acknowledge your request in 24–48 business hours, review it, and process the refund within 7–10 business days upon approval.
        </p>
        <p><strong>Note:</strong>Within 7 working days, the amount will be credited back to the customer original payment method or payment account.</p>

        <h2>Cancellation Policy</h2>
        <p>
          You may cancel your subscription anytime via your account settings. Upon cancellation:
        </p>
        <ul>
          <li>You will not be charged for the next billing cycle.</li>
          <li>You will continue to have access to services until the end of your current cycle.</li>
          <li>No partial refunds for unused time in the active billing period.</li>
        </ul>

        <h2>Contact Information</h2>
        <p>For refund or cancellation-related support, contact:</p>
        <p><strong>UBS Bill – Customer Support</strong></p>
        <p>📧 Email: <a href="mailto:support@ubsbill.com">support@ubsbill.com</a></p>
      </div>
    </div>
    </div>
  );
};

export default ReturnPolicy;
