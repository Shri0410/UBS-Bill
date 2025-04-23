import React from "react";
import { useNavigate } from "react-router-dom";
import TallyPdf from "../../../assets/Syllabus/Tally.pdf"; // Adjust the path if needed
import "./Description.css";

export default function Tally() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Tally",
        pdfFile: TallyPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Tally</h1>
        <div className="desc-content">
          <p className="desc-text left">
            Tally is one of the most widely used accounting software in India. It provides comprehensive solutions for accounting, inventory management, taxation, payroll, and more. This course offers a complete overview of Tally ERP and its real-time applications in business environments.

            <h2>Topics Covered in Tally</h2>
            <ul>
              <li>Accounting Fundamentals</li>
              <li>Company Formation and Setup</li>
              <li>Ledger Creation & Printing of Cheques</li>
              <li>Bank Reconciliation & Credit Limit Setup</li>
              <li>Theories and Practical Aspects of Taxation (TDS, GST)</li>
              <li>Cost Categories and Cost Centers</li>
              <li>Sales, Purchase, Contra, and Manufacturing Vouchers</li>
              <li>Balance Sheet Preparation</li>
            </ul>

            <h2>Concepts or Modules in Tally</h2>
            <ul>
              <li>Fundamentals of Accounting</li>
              <li>Introduction to Tally and Company Creation</li>
              <li>Golden Rules of Accounting</li>
              <li>Future Precision Setup for a Company</li>
              <li>General Entries and Simple Problems</li>
              <li>Accounting Master (Ledger, Group, Account Opening)</li>
              <li>Accounting Vouchers</li>
              <li>Cost Center & Cost Category Selection</li>
              <li>GST Implementation and Overview</li>
              <li>TDS Introduction and Calculation</li>
              <li>Bank Reconciliation Statement</li>
            </ul>

            <h2>Additional Modules</h2>
            <ul>
              <li>Payroll Management in Tally</li>
              <li>Import and Export Transactions</li>
              <li>Purchase and Sales Order Processing</li>
              <li>Introduction to Configuration Settings (F11 & F12)</li>
              <li>Modular Courses for Specialized Learning</li>
            </ul>

            <p>
              This course is ideal for students, professionals, and business owners who want to gain hands-on experience in accounting and business management using Tally. Learn from industry experts and become proficient in all modules essential for accounting and compliance.
            </p>

            <p>
              <strong>CAREERHUB TECHNOLOGY</strong> offers one of the best Tally Training Programs in Pune, designed to help you master practical accounting skills and apply them in real-world business situations.
            </p>
          </p>
        </div>
        <button className="enquiry-btn" onClick={handleClick}>
          Download Syllabus PDF
        </button>
      </div>
    </section>
  );
}
