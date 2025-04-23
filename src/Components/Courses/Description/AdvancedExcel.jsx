import React from "react";
import { useNavigate } from "react-router-dom";
import AdvancedExcelPdf from "../../../assets/Syllabus/Excel.pdf"; // Adjust path as needed
import "./Description.css";

export default function AdvancedExcel() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Advanced Excel",
        pdfFile: AdvancedExcelPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Advanced Excel</h1>
        <div className="desc-content">
          <p className="desc-text left">
            Advanced Excel is an effective tool for analyzing, comparing, and storing data. It offers powerful features like formulas, tables, and graphical tools to simplify large-scale calculations and data analysis, ultimately improving business performance.

            <h2>About Advanced Excel</h2>
            <p>
              This course teaches advanced features and functions of Excel, helping with complex calculations, large data handling, and professional data presentation. It's essential for improving company decision-making and productivity.
            </p>

            <h2>Advanced Excel Training Includes:</h2>
            <ul>
              <li>Difference between Excel and Advanced Excel</li>
              <li>Complex functions and formulas (e.g., VLOOKUP, SUMPRODUCT)</li>
              <li>Data lookup and retrieval from large datasets</li>
              <li>Spreadsheet operations with diagrams, equations, and tools</li>
              <li>Excel productivity hacks and shortcuts</li>
              <li>Customized ribbon for faster navigation</li>
            </ul>

            <h2>Advanced Features & Concepts</h2>
            <ul>
              <li><strong>Data Tables:</strong> For modeling and analysis of large data sets</li>
              <li><strong>Solver:</strong> Solve practical problems by analyzing all possibilities</li>
              <li><strong>Simulations:</strong> Real-world data simulation using statistical functions</li>
              <li><strong>Forecasting:</strong> Time-series forecasting and seasonal trend analysis</li>
              <li><strong>Trend Analysis:</strong> Using built-in functions and charts to interpret data patterns</li>
              <li><strong>Scenario Analysis:</strong> Explore various business cases and what-if analysis</li>
            </ul>

            <h2>Excel Tips & Skills</h2>
            <ul>
              <li>Keyboard & Mouse Shortcuts</li>
              <li>Best practices with workbooks and large data sets</li>
              <li>Custom Excel functions and efficient data handling</li>
              <li>Mastery over formulas like SUMPRODUCT, nested IFs, and more</li>
            </ul>

            <h2>Why Choose This Course?</h2>
            <p>
              Microsoft Excel is a vital tool for calculations, visualization, and data management. This course provides practical exposure to real-world problems and teaches users how to create effective spreadsheets, automate tasks, and produce professional reports. Excel's graphing, formatting, and smart data-handling capabilities make it indispensable in any domain.
            </p>

            <p>
              <strong>CAREERHUB TECHNOLOGY</strong> offers the best Advanced Excel Training in Pune. Our comprehensive course focuses on real-time applications, productivity techniques, and is designed for professionals aiming to enhance their Excel skills and career prospects.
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
