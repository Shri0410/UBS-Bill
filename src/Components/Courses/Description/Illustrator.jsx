import React from "react";
import { useNavigate } from "react-router-dom";
import IllustratorPdf from "../../../assets/Syllabus/ILLUSTRATOR.pdf"; // make sure this path is correct
import "./Description.css";

export default function Illustrator() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Adobe Illustrator",
        pdfFile: IllustratorPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Adobe Illustrator</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            Adobe Illustrator is a vector graphics software used to create
            logos, icons, drawings, typography, and complex illustrations. This
            course focuses on practical tools, real-world applications, and
            creative techniques for professional graphic design.

            <h2>Learning Objectives</h2>
            <ul>
              <li>Getting to know the Illustrator workspace and preferences</li>
              <li>Making a custom Tool panel</li>
              <li>Understanding paths, views, selection tools, fills and strokes</li>
              <li>Setting up preferences and color settings</li>
              <li>Creating basic geometric shapes with the Shape tools</li>
              <li>Live Corners and reshape segment techniques</li>
              <li>Using the enhanced features in the Pencil tool</li>
              <li>Using a grid and/or Smart Guides to aid symmetrical drawing</li>
              <li>Using the Bézier Pen, Direct Selection tool, and Anchor Point tool efficiently</li>
              <li>Applying and editing color gradients to filled regions</li>
              <li>Creating and using swatches, tints, gradients, and patterns on filled regions</li>
              <li>Transform tools including scaling, rotating, distorting, shearing, and reflecting</li>
              <li>Using the Pathfinder panel to make complex shapes</li>
              <li>Working with the Blend tool/command and its options</li>
              <li>Creating a compound path</li>
              <li>Adobe Illustrator Tips and Tricks</li>
              <li>Export & Import files in Illustrator</li>
            </ul>

            <p>
              <strong>CAREER HUB TECHNOLOGY</strong> offers project-based Illustrator training for students interested in digital design, branding, and print media.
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
