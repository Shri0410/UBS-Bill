import React from "react";
import "./ReturnPolicy.css";
import Return from "../assets/RetailPOS2.jpg";

const PrivacyPolicy = () => {
  return (
    <div>
      <div class="banner-container">
        <img src={Return} alt="banner" class="banner-image" />
      </div>
      <div className="privacy-policy-container">
        <pre className="privacy-text">
          {`
Return & Refund Policy – UBS Bill
At UBS Bill, we strive to provide the highest quality of service and customer satisfaction. This Return & Refund Policy outlines the conditions under which refunds may be issued for subscriptions or services purchased through our platform.

1. Subscription Services
UBS Bill provides digital services on a subscription or prepaid basis. As such, our services are non-tangible and non-returnable, and thus not eligible for standard returns. However, we do offer refunds under specific, limited circumstances as described below.

2. Free Trial Period
If you are a new user, you may be eligible for a free trial period. During this trial, you may cancel your subscription at any time without incurring any charges. Once the trial period ends and payment is processed, standard refund conditions apply.

3. Eligibility for Refunds
You may be eligible for a full or partial refund under the following conditions:
Duplicate Payment: If you have been charged twice for the same service, a full refund of the duplicate charge will be provided.
Service Not Delivered: If you paid for a premium feature or service that was not made available due to a verified technical issue on our end.
Billing Error: If an incorrect amount was charged due to a technical or processing error.
Note: Refund requests must be submitted within 7 days of the transaction date.

4. Non-Refundable Cases
Refunds will not be issued under the following conditions:
Change of mind or dissatisfaction after service usage.
Failure to cancel an ongoing subscription before the renewal date.
Misuse or violation of our Terms and Conditions.
Downtime due to third-party service failures or internet issues on the client’s end.
Incomplete usage of subscribed features.

5. Refund Process
To initiate a refund, please contact our support team with the following information:
Registered email address
Transaction ID
Date and amount of payment
Reason for refund request
Once we receive your request, we will:
Acknowledge receipt within 24–48 business hours.
Review and validate your claim.
If approved, process the refund within 7–10 business days via the original payment method.

6. Cancellation Policy
You can cancel your subscription at any time from your account settings. Upon cancellation:
You will not be charged in the next billing cycle.
Access to premium services will continue until the end of the current billing period.
No partial refunds will be provided for unused time in the active period.
7. Contact Information
For all refund or cancellation-related queries, please reach out to:

UBS Bill – Customer Support
📧 Email: support@ubsbill.com
`}
        </pre>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
