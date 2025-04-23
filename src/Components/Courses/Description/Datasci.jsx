import React from "react";
import { useNavigate } from "react-router-dom";
import DataSciencePdf from "../../../assets/Syllabus/Data Science.pdf"; // Adjust the path as needed
import "./Description.css";

export default function Datasci() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Data Science",
        pdfFile: DataSciencePdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Data Science</h1>
        <div className="desc-content">
          <p className="desc-text left">
            This Data Science course is a comprehensive, industry-focused program designed for beginners to professionals. You'll master tools and techniques used in real-world data science projects including programming, databases, visualization tools, and machine learning.

            <h2>Highlights</h2>
            <ul>
              <li>Beginner to Pro level training</li>
              <li>Flexible Batch Timings</li>
              <li>8 Industry Projects</li>
              <li>Daily Assignments + Doubt Solving</li>
              <li>100% Job Assistance</li>
              <li>Interview Preparation + Exams</li>
              <li>Grace Period of 5 Months for Revisions</li>
            </ul>

            <h2>Course Modules</h2>

            <h3>1. Python & Advanced Python</h3>
            <ul>
              <li>Basics to Advanced (Syntax, Loops, Functions, Regex)</li>
              <li>Modules: OS, NumPy, Pandas, Seaborn, Plotly</li>
              <li>5 Mini Projects + 2 Major Projects</li>
            </ul>

            <h3>2. Pandas GUI</h3>
            <ul>
              <li>GUI-based Data Analysis</li>
            </ul>

            <h3>3. Advanced Excel</h3>
            <ul>
              <li>Functions, Charts, Lookups</li>
              <li>PivotTables, Data Validation, Macros</li>
            </ul>

            <h3>4. MySQL</h3>
            <ul>
              <li>CRUD Operations, Joins, Functions</li>
              <li>Practical SQL Hands-on</li>
            </ul>

            <h3>5. Tableau</h3>
            <ul>
              <li>Dashboards, Charts, Maps, Story Points</li>
              <li>Device Designer, Filters, Interactivity</li>
            </ul>

            <h3>6. Power BI</h3>
            <ul>
              <li>Data Modeling, Relationships, KPIs</li>
              <li>Dashboard Creation</li>
            </ul>

            <h3>7. R Language</h3>
            <ul>
              <li>Introduction to R Programming (Basics to Intermediate)</li>
            </ul>

            <p>
              This course is tailored for anyone looking to build a career in data science and analytics. It provides expert guidance, project-based learning, and industry-aligned content to make you job-ready.
            </p>

            <p>
              <strong>CAREERHUB TECHNOLOGY</strong> offers a complete learning experience with practicals, placement help, and mentoring.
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