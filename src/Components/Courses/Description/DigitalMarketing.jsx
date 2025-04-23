import React from "react";
import { useNavigate } from "react-router-dom";
import DigitalMarketingPdf from "../../../assets/Syllabus/Digital Marketing.pdf"; // Make sure the path is correct
import "./Description.css";

export default function DigitalMarketing() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Digital Marketing",
        pdfFile: DigitalMarketingPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Digital Marketing</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            Digital Marketing is the backbone of modern business strategies. This course is designed to provide a comprehensive understanding of online marketing tactics and tools, empowering students to build successful digital campaigns and optimize brand presence across various platforms.

            <h2>Learning Objectives</h2>
            <ul>
              <li>Understand the fundamentals and scope of digital marketing</li>
              <li>Plan, design, and build optimized websites</li>
              <li>Implement SEO techniques to boost organic traffic</li>
              <li>Run paid ad campaigns using Google Ads and social media platforms</li>
              <li>Craft effective content marketing strategies and email campaigns</li>
              <li>Master affiliate, influencer, and mobile marketing techniques</li>
              <li>Analyze performance using tools like Google Analytics</li>
              <li>Manage online reputation and ecommerce platforms</li>
              <li>Automate workflows with CRM and chatbot tools</li>
              <li>Build a complete digital marketing strategy and portfolio</li>
            </ul>

            <h2>Course Syllabus</h2>
            <ol>
              <li>Introduction to Digital Marketing</li>
              <li>Website Planning & Development</li>
              <li>Search Engine Optimization (SEO)</li>
              <li>Search Engine Marketing (SEM / PPC)</li>
              <li>Social Media Marketing (SMM)</li>
              <li>Content Marketing</li>
              <li>Email Marketing</li>
              <li>Affiliate Marketing</li>
              <li>Influencer Marketing</li>
              <li>Web Analytics (GA4)</li>
              <li>Mobile Marketing</li>
              <li>Online Reputation Management (ORM)</li>
              <li>E-Commerce Marketing</li>
              <li>Marketing Automation & Tools</li>
              <li>Digital Marketing Strategy & Planning</li>
            </ol>

            <p>
              <strong>CAREER HUB TECHNOLOGY</strong> provides in-depth training on all digital marketing modules with real-time projects, tools, and case studies to prepare students for high-paying roles in the industry.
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
