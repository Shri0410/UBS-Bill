import React from "react";
import CadPdf from "../../../assets/Syllabus/acc.pdf";
import "./Description.css";

export default function Acc() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Accounting & Tally Prime Training</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text">
            **Build a strong foundation in Accounting & Financial Management
            with our Tally Prime Training!** This course is ideal for
            **students, entrepreneurs, and finance professionals** who want to
            gain expertise in **computerized accounting and GST-compliant
            bookkeeping**. Learn how to efficiently manage **ledger entries,
            financial statements, tax calculations, payroll, and inventory
            management** using **Tally Prime**. Our hands-on training ensures
            you master **balance sheets, profit & loss accounts, GST filing, and
            banking operations**, making you job-ready for accounting roles in
            any industry. **Enhance your financial expertise and become an
            accounting professional today!**
            <a href={CadPdf} download>
              Download Syllabus PDF
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
