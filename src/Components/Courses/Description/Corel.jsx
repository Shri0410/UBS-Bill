import React from "react";
import { useNavigate } from "react-router-dom";
import CorelPdf from "../../../assets/Syllabus/COREL DRAW.pdf";
import "./Description.css";

export default function Corel() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "CorelDRAW",
        pdfFile: CorelPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">CorelDRAW</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            CorelDRAW is a leading graphic design software used for creating vector illustrations, layouts, logos, and more.
            This course blends theory with practical case studies to help students design a variety of real-world print materials.

          <h2>Learning Objectives</h2>
          <ul>
            <li>Case Study: Visiting Card</li>
            <li>Understanding the Color Palette</li>
            <li>Case Study: Sticker</li>
            <li>Case Study: Letterhead with Logo</li>
            <li>Working with the Objects</li>
            <li>Case Study: Wedding Card</li>
            <li>Case Study: Flex Banner</li>
            <li>Understanding other controls (Layers and Tables)</li>
            <li>Case Study: Flyer with Coupon</li>
            <li>Case Study: Brochure</li>
            <li>Other Features</li>
            <li>Case Study: Product Box Package</li>
            <li>Case Study: Book Cover</li>
            <li>Case Study: Newspaper Advertising</li>
            <li>Case Study: Magazine Inner Page</li>
          </ul>

          <p>
            <strong>CAREER HUB TECHNOLOGY</strong> helps you master CorelDRAW with a creative and practical approach, building strong design portfolios for print and digital industries.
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
