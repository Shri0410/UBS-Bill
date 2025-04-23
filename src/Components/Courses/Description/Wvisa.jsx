import React from "react";
import "./Description.css";
import { useNavigate } from "react-router-dom";

export default function Wvisa() {
  const navigate = useNavigate();

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Work Visa</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>🇦🇪 Dubai / UAE Work Visa Details (for Indians)</h1>

            <h2>✅ What is a UAE Work Visa?</h2>
            <p>
              A UAE Work Visa allows a foreign national to live and work legally
              in the UAE. It is typically sponsored by an employer and is issued
              after you secure a job offer from a UAE-based company.
            </p>

            <h2>📝 Step-by-Step Process</h2>
            <ol>
              <li>
                <strong>🔍 Job Offer</strong>
                <ul>
                  <li>Secure a job offer from a UAE-registered employer.</li>
                  <li>The employer starts the visa process.</li>
                </ul>
              </li>
              <li>
                <strong>🛂 Work Permit (Initial Approval)</strong>
                <ul>
                  <li>
                    Employer applies for a Work Permit (also called Labor
                    Approval) from MoHRE (Ministry of Human Resources &
                    Emiratisation).
                  </li>
                  <li>
                    Once approved, you get an Entry Permit (valid for 2 months).
                  </li>
                </ul>
              </li>
              <li>
                <strong>✈️ Entry to UAE</strong>
                <ul>
                  <li>You can now enter the UAE using the Entry Permit.</li>
                  <li>
                    Within 60 days, the employer completes further formalities.
                  </li>
                </ul>
              </li>
              <li>
                <strong>🩺 Medical Fitness Test</strong>
                <ul>
                  <li>Mandatory after arrival in UAE.</li>
                  <li>
                    Includes blood test and chest X-ray (to check for
                    communicable diseases).
                  </li>
                </ul>
              </li>
              <li>
                <strong>🆔 Emirates ID Registration</strong>
                <ul>
                  <li>Biometric capture (fingerprints & photo).</li>
                  <li>
                    Apply through ICP (Identity and Citizenship Authority).
                  </li>
                </ul>
              </li>
              <li>
                <strong>🏷️ Residence Visa Stamping</strong>
                <ul>
                  <li>
                    Your passport is stamped with a UAE residence visa (usually
                    valid for 1–2 years).
                  </li>
                  <li>
                    You are now officially allowed to work and live in the UAE.
                  </li>
                </ul>
              </li>
            </ol>

            <h2>📑 Documents Required</h2>
            <table border="1" cellpadding="8" cellspacing="0">
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Passport</td>
                  <td>Minimum 6-month validity</td>
                </tr>
                <tr>
                  <td>Passport-sized photos</td>
                  <td>White background</td>
                </tr>
                <tr>
                  <td>Educational Certificates</td>
                  <td>Attested (MOFA + UAE Embassy)</td>
                </tr>
                <tr>
                  <td>Medical Test Report</td>
                  <td>From authorized UAE medical center</td>
                </tr>
                <tr>
                  <td>Police Clearance (if required)</td>
                  <td>From Indian authorities</td>
                </tr>
                <tr>
                  <td>Job Offer/Contract</td>
                  <td>Signed copy from the employer</td>
                </tr>
              </tbody>
            </table>

            <h2>⏱️ Processing Time</h2>
            <ul>
              <li>
                <strong>Initial Work Permit:</strong> 5–7 working days
              </li>
              <li>
                <strong>Full Visa Process (after entry):</strong> 2–4 weeks
              </li>
            </ul>

            <h2>🛑 Important Notes</h2>
            <ul>
              <li>The employer is legally responsible for the visa process.</li>
              <li>
                You cannot apply for a UAE work visa on your own (except through
                licensed freelance permits or free zone authorities).
              </li>
              <li>
                If you change jobs, a new visa must be issued by the new
                employer.
              </li>
            </ul>
          </p>
        </div>
      </div>
    </section>
  );
}
