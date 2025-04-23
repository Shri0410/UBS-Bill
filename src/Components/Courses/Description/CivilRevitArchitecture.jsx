import React from "react";
import { useNavigate } from "react-router-dom";
import RevitPdf from "../../../assets/Syllabus/CIVIL Revit Architecture.pdf";
import "./Description.css";

export default function CivilRevitArchitecture() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Civil Revit Architecture",
        pdfFile: RevitPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">CIVIL REVIT ARCHITECTURE</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <div class="course-container">
              <h2>CIVIL Revit Architecture</h2>
              <p>
                As Per The Requirement Of Architecture With Interacting As
                Non-Conventional Method, Graphix Technologies has designed this
                Revit course for new users who want to become proficient with
                Revit as supporting element representations.
              </p>

              <h3>📝 Syllabus Overview</h3>

              <div class="syllabus">
                <h4>📅 Day 1</h4>
                <ul>
                  <li>Introduction</li>
                  <li>About BIM</li>
                  <li>Introduction to Autodesk Revit Architecture</li>
                  <li>Revit File Types</li>
                  <li>Exploring User Interface</li>
                  <li>Building Elements</li>
                  <li>Starting a New Project</li>
                </ul>

                <h4>📅 Day 2</h4>
                <ul>
                  <li>Drawing Plan as per Dimension</li>
                  <li>Drawing Aids</li>
                  <li>Project Units</li>
                  <li>
                    Levels
                    <ul>
                      <li>Adding Levels</li>
                      <li>Modifying Levels</li>
                      <li>Creating Level Head</li>
                      <li>Constrain Levels</li>
                    </ul>
                  </li>
                  <li>Grids</li>
                  <li>
                    Walls
                    <ul>
                      <li>Create New Wall type</li>
                      <li>Location Line</li>
                      <li>Wall joins</li>
                      <li>Compound Wall</li>
                    </ul>
                  </li>
                </ul>

                <h4>📅 Day 3</h4>
                <ul>
                  <li>More in Depth –Wall</li>
                  <li>Modify walls</li>
                  <li>Wall layer wrapping</li>
                  <li>Stacked wall</li>
                  <li>Vertically compound Wall</li>
                  <li>Wall shapes and Openings</li>
                  <li>Wall sweeps and Reveals</li>
                  <li>Construction Modeling Tools</li>
                  <li>Parts</li>
                  <li>Assemblies</li>
                </ul>

                <h4>📅 Day 4</h4>
                <ul>
                  <li>
                    Modify Tools: Move, Copy, Create Similar, Rotate, Mirror,
                    Array, Scale
                  </li>
                </ul>

                <h4>📅 Day 5</h4>
                <ul>
                  <li>Split Element</li>
                  <li>Trim</li>
                  <li>Align</li>
                  <li>Offset</li>
                  <li>Pin/Unpin</li>
                  <li>Doors</li>
                  <li>Windows</li>
                  <li>Keyboard Shortcuts</li>
                </ul>

                <h4>📅 Day 6 to Day 30</h4>
                <p>
                  📌 Covers advanced 3D modeling, Roofs, Curtain Walls,
                  Staircases, Conceptual Modeling, Tagging, Sheets, Rendering,
                  Energy Simulation, Site Design, Worksharing, CAD Linking,
                  Phasing, Family Creation, Adaptive Components, and more.
                </p>
              </div>
            </div>
          </p>
        </div>
        <button className="enquiry-btn" onClick={handleClick}>
          Download Syllabus PDF
        </button>
      </div>
    </section>
  );
}
