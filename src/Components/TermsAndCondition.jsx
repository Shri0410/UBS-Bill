import React from "react";
import "./TermsAndCondition.css";
import Terms from "../assets/Terms.jpg";
const PrivacyPolicy = () => {
  return (
    <div>
      <div class="banner-container">
        <img src={Terms} alt="banner" class="banner-image" />
      </div>
      <div className="privacy-policy-container">
        <pre className="privacy-text">
          {`
TERMS AND CONDITIONS – UBS Bill
Introduction
Welcome to UBS Bill. These Terms and Conditions (the "Terms") govern your access to and use of our website www.ubsbill.com (the “Site”) and any associated mobile or web-based applications (collectively, the “Platform”), which are operated by UBS Bill ("we", "our", or "us"). By using our services or accessing the Platform, you agree to comply with and be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must immediately stop using our services..

Purpose
UBS Bill provides online billing, payment collection, and utility management services. We offer value-added services including subscription plans, customer communication tools, reports, invoicing, and secure online payment gateways to simplify and streamline the billing process for our clients.
Definitions

Services: All billing, invoicing, payment processing, customer management, reporting, and integration services offered via UBS Bill.
Content: All content created by UBS Bill including designs, interfaces, software, logos, graphics, data reports, and visual elements.
User Content: Any data or material submitted, uploaded, or displayed by the user including customer information, payment data, business-related input, and messages.
Subscription: A plan selected by the user for recurring billing features or enhanced services.

License & Access
You are granted a limited, non-exclusive, non-transferable license to use UBS Bill's platform for lawful purposes in accordance with these Terms. You must not misuse, duplicate, modify, or reverse engineer any portion of the service unless explicitly authorized.

User Responsibilities
You agree not to:
Use the platform for unlawful purposes.
Breach or violate any applicable laws.
Upload or share any malicious content or viruses.
Interfere with or disrupt the service or servers.
Attempt to gain unauthorized access to accounts or systems.

Account Management
Users are responsible for maintaining the confidentiality of their login credentials and any activity that occurs under their account. UBS Bill will not be held liable for any unauthorized access resulting from user negligence.

Payment Terms
UBS Bill services may be availed under a subscription plan or one-time purchase basis.
Payments must be made online through our secure payment gateway.
Subscriptions are billed in advance on a monthly or yearly basis.
No refunds are provided for partial usage or unused features.
Prices may be updated at our discretion with prior notice.

Free Trial
We may offer free trial access to certain features or services for a limited period. After the trial ends, you will be charged according to the selected plan unless cancelled before the trial expiration.

Data Privacy
UBS Bill adheres to data protection regulations. We collect, process, and store personal and transactional data strictly as outlined in our Privacy Policy. By using the platform, you consent to such processing.
Intellectual Property
All rights, title, and interest in the UBS Bill platform, including all software, content, trademarks, and logos are owned by or licensed to UBS Bill. No part of the platform may be copied or reused without our explicit written permission.

User Content Ownership
You retain ownership of your uploaded data and content. However, by using the services, you grant UBS Bill a non-exclusive, royalty-free license to use, store, and process this data solely for the purpose of providing the services.

Third-Party Services
UBS Bill may contain links or integrate with third-party applications or services. We are not responsible for the content, accuracy, or practices of such third parties and your interactions with them are solely at your own risk.
Service Availability & Modifications
UBS Bill reserves the right to modify, suspend, or discontinue any part of its service without notice. We are not liable for any damages arising from such interruptions or changes.

Termination
UBS Bill may suspend or terminate your access to the platform at its sole discretion, especially in the case of:
Breach of terms
Non-payment
Misuse of the platform
Legal compliance

Disclaimers & Limitation of Liability
The platform is provided "as is" and "as available". UBS Bill does not warrant uninterrupted or error-free access. We are not liable for:
Any indirect, incidental, or consequential damages
Business interruptions or loss of data
Unauthorized access to user data
Our liability in any circumstance is limited to the amount paid by the user in the preceding 12 months.

Indemnification
You agree to indemnify, defend, and hold harmless UBS Bill and its affiliates from any claims, losses, damages, liabilities, costs, or expenses arising from your use of the platform or violation of these Terms.
Communication
All communications related to your account including notifications, updates, and billing will be provided electronically via email or displayed on your dashboard.

Governing Law
These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall fall under the exclusive jurisdiction of courts located in Ahmedabad, Gujarat, India.
Updates to Terms
UBS Bill reserves the right to update these Terms from time to time. Continued use of the platform after changes implies acceptance of the revised terms. Users are encouraged to regularly review the Terms.

Contact Us
If you have any questions or concerns regarding these Terms, please contact us at:
UBS Bill Support Team
Email: support@ubsbill.com
`}
        </pre>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
