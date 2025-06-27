import React from "react";
import "./TermsAndCondition.css";
import Terms from "../assets/Terms.jpg";

const TermsAndCondition = () => {
  return (
    <div>
      <div className="banner-container">
        <img src={Terms} alt="banner" className="banner-image" />
      </div>
      <div className="terms-container">
        <div className="terms-text">
          <h1>TERMS AND CONDITIONS – UBS Bill</h1>
          <p>
            Welcome to UBS Bill. These Terms and Conditions (the "Terms") govern your access to and use of our website www.ubsbill.com
            (the “Site”) and any associated mobile or web-based applications (collectively, the “Platform”), which are operated by UBS
            Bill ("we", "our", or "us"). By using our services or accessing the Platform, you agree to comply with and be bound by these
            Terms and our Privacy Policy. If you do not agree to these Terms, you must immediately stop using our services.
          </p>

          <h2>Purpose</h2>
          <p>
            UBS Bill provides online billing, payment collection, and utility management services. We offer value-added services
            including subscription plans, customer communication tools, reports, invoicing, and secure online payment gateways to
            simplify and streamline the billing process for our clients.
          </p>

          <h2>Definitions</h2>
          <p><strong>Services:</strong> All billing, invoicing, payment processing, customer management, reporting, and integration services offered via UBS Bill.</p>
          <p><strong>Content:</strong> All content created by UBS Bill including designs, interfaces, software, logos, graphics, data reports, and visual elements.</p>
          <p><strong>User Content:</strong> Any data or material submitted, uploaded, or displayed by the user including customer information, payment data, business-related input, and messages.</p>
          <p><strong>Subscription:</strong> A plan selected by the user for recurring billing features or enhanced services.</p>

          <h2>License & Access</h2>
          <p>
            You are granted a limited, non-exclusive, non-transferable license to use UBS Bill's platform for lawful purposes in accordance with these Terms. You must not misuse, duplicate, modify, or reverse engineer any portion of the service unless explicitly authorized.
          </p>

          <h2>User Responsibilities</h2>
          <ul>
            <li>Use the platform for lawful purposes.</li>
            <li>Not breach or violate any applicable laws.</li>
            <li>Not upload or share any malicious content or viruses.</li>
            <li>Not interfere with or disrupt the service or servers.</li>
            <li>Not attempt to gain unauthorized access to accounts or systems.</li>
          </ul>

          <h2>Account Management</h2>
          <p>
            Users are responsible for maintaining the confidentiality of their login credentials and any activity that occurs under
            their account. UBS Bill will not be held liable for any unauthorized access resulting from user negligence.
          </p>

          <h2>Payment Terms</h2>
          <ul>
            <li>Services may be availed under a subscription or one-time purchase.</li>
            <li>Payments must be made online via secure gateway.</li>
            <li>Subscriptions are billed in advance monthly or yearly.</li>
            <li>No refunds for partial usage or unused features.</li>
            <li>Prices may be updated with prior notice.</li>
          </ul>

          <h2>Free Trial</h2>
          <p>
            We may offer free trial access to certain features or services for a limited period. After the trial ends, you will be
            charged according to the selected plan unless cancelled before the trial expiration.
          </p>

          <h2>Free Trial Period</h2>
          <p>
          If you are a new user, you may be eligible for a free trial period. During this trial, you may cancel your subscription at any time without incurring any charges. Once the trial period ends and payment is processed, standard refund conditions apply.
          </p>

          <h2>Eligibility for Refunds</h2>
          <p>
          You may be eligible for a full or partial refund under the following conditions:
          Duplicate Payment: If you have been charged twice for the same service, a full refund of the duplicate charge will be provided.
          Service Not Delivered: If you paid for a premium feature or service that was not made available due to a verified technical issue on our end.
          Billing Error: If an incorrect amount was charged due to a technical or processing error.
          Note: Refund requests must be submitted within 7 days of the transaction date.
          </p>

          <h2>Non-Refundable Cases</h2>
          <p>
          Refunds will not be issued under the following conditions:
          Change of mind or dissatisfaction after service usage.
          Failure to cancel an ongoing subscription before the renewal date.
          Misuse or violation of our Terms and Conditions.
          Downtime due to third-party service failures or internet issues on the client’s end.
          Incomplete usage of subscribed features.
          </p>

          <h2>Refund Process</h2>
          <p>
          To initiate a refund, please contact our support team with the following information:
          Registered email address
          Transaction ID
          Date and amount of payment
          Reason for refund request
          Once we receive your request, we will:
          Acknowledge receipt within 24–48 business hours.
          Review and validate your claim.
          If approved, process the refund within 7–10 business days via the original payment method.
          </p>
          <p><strong>Note:</strong>Within 7 working days, the amount will be credited back to the customer original payment method or payment account.</p>

          <h2>Cancellation Policy</h2>
          <p>
          You can cancel your subscription at any time from your account settings. Upon cancellation:
          You will not be charged in the next billing cycle.
          Access to premium services will continue until the end of the current billing period.
          No partial refunds will be provided for unused time in the active period.
          </p>

          <h2>Data Privacy</h2>
          <p>
            UBS Bill adheres to data protection regulations. We collect, process, and store personal and transactional data strictly
            as outlined in our Privacy Policy. By using the platform, you consent to such processing.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All rights, title, and interest in the UBS Bill platform, including all software, content, trademarks, and logos are owned
            by or licensed to UBS Bill. No part of the platform may be copied or reused without our explicit written permission.
          </p>

          <h2>User Content Ownership</h2>
          <p>
            You retain ownership of your uploaded data and content. However, by using the services, you grant UBS Bill a
            non-exclusive, royalty-free license to use, store, and process this data solely for the purpose of providing the services.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            UBS Bill may contain links or integrate with third-party applications or services. We are not responsible for the content,
            accuracy, or practices of such third parties and your interactions with them are solely at your own risk.
          </p>

          <h2>Service Availability & Modifications</h2>
          <p>
            UBS Bill reserves the right to modify, suspend, or discontinue any part of its service without notice. We are not liable
            for any damages arising from such interruptions or changes.
          </p>

          <h2>Termination</h2>
          <p>
            UBS Bill may suspend or terminate your access to the platform at its sole discretion, especially in the case of breach of
            terms, non-payment, misuse of the platform, or legal compliance.
          </p>

          <h2>Disclaimers & Limitation of Liability</h2>
          <p>
            The platform is provided "as is" and "as available". UBS Bill does not warrant uninterrupted or error-free access. We are
            not liable for indirect, incidental, or consequential damages, business interruptions, loss of data, or unauthorized access.
            Our liability is limited to the amount paid by the user in the last 12 months.
          </p>

          <h2>Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless UBS Bill and its affiliates from any claims, losses, damages, liabilities,
            costs, or expenses arising from your use of the platform or violation of these Terms.
          </p>

          <h2>Communication</h2>
          <p>
            All communications related to your account including notifications, updates, and billing will be provided electronically via
            email or displayed on your dashboard.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall fall under the
            exclusive jurisdiction of courts located in Ahmedabad, Gujarat, India.
          </p>

          <h2>Updates to Terms</h2>
          <p>
            UBS Bill reserves the right to update these Terms from time to time. Continued use of the platform after changes implies
            acceptance of the revised terms. Users are encouraged to regularly review the Terms.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions or concerns regarding these Terms, please contact us at:<br />
            <strong>UBS Bill Support Team</strong><br />
            <p>📧 Email: <a href="mailto:support@ubsbill.com">support@ubsbill.com</a></p>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndCondition;