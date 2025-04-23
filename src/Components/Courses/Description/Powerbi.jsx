import React from "react";
import CadPdf from "../../../assets/Syllabus/PowerBI.pdf";
import "./Description.css";

export default function Powerbi() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Power BI Training</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text">
            **Master business intelligence with Power BI** at CAREER HUB
            TECHNOLOGY Solutions! This course is perfect for **business
            analysts, data professionals, and managers** looking to **visualize
            and analyze business data effectively**. Learn how to **connect,
            transform, and model data** from various sources, create
            **interactive reports and dashboards**, and uncover insights using
            **DAX (Data Analysis Expressions)**. Develop skills to present data
            in a meaningful way, enabling organizations to make **data-driven
            decisions**. Our hands-on training will equip you with the expertise
            needed for **roles in business intelligence, financial analysis, and
            data-driven decision-making**. **Turn data into actionable insights
            with Power BI!**
            <a href={CadPdf} download>
              Download Syllabus PDF
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
