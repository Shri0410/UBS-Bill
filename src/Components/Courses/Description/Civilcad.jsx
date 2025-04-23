import React from "react";
import { useNavigate } from "react-router-dom";
import CadPdf from "../../../assets/Syllabus/CIVIL AUTO.pdf"; // Replace with actual PDF path
import "./Description.css";

export default function Civilcad() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Civil AutoCAD",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">CIVIL AUTO-CAD</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>ETABS - Structural Analysis & Design</h1>

            <h2>📘 Module 1: Introduction</h2>
            <ul>
              <li>Basics of Structural Engineering</li>
              <li>Importance of Software in Design</li>
              <li>ETABS Interface & Workflow</li>
              <li>Relevant IS Codes: IS 456, 875, 1893, 13920</li>
            </ul>

            <h2>📐 Module 2: Project Setup & Modeling</h2>
            <ul>
              <li>Grids, Levels & Units</li>
              <li>Beams, Columns, Slabs, Walls</li>
              <li>Material & Section Properties (IS-based)</li>
            </ul>

            <h2>🧱 Module 3: Load Definitions</h2>
            <ul>
              <li>Dead, Live, Wind, Earthquake Loads</li>
              <li>Load Patterns & Combinations</li>
              <li>Point, Uniform, Area & Line Loads</li>
            </ul>

            <h2>⚙️ Module 4: Structural Analysis</h2>
            <ul>
              <li>Supports & Slab Meshing</li>
              <li>Linear Static Analysis</li>
              <li>Bending, Shear, Drift, Displacement, Reactions</li>
            </ul>

            <h2>🧮 Module 5: Structural Design</h2>
            <ul>
              <li>Beams, Columns, Slabs, Shear Walls</li>
              <li>Reinforcement Detailing</li>
              <li>Design Checks (Drift, Torsion, Overturning)</li>
            </ul>

            <h2>🌍 Module 6: Earthquake & Wind Loads</h2>
            <ul>
              <li>Seismic Parameters (IS 1893)</li>
              <li>Response Spectrum & Intro to Time History</li>
              <li>Wind Loads (IS 875 Part 3)</li>
            </ul>

            <h2>🧰 Module 7: Foundation Modeling (Advanced)</h2>
            <ul>
              <li>Raft & Pile Foundation</li>
              <li>Soil-Structure Interaction Basics</li>
            </ul>

            <h2>📤 Module 8: Documentation & Detailing</h2>
            <ul>
              <li>Design & Analysis Reports</li>
              <li>Reinforcement & BBS</li>
              <li>Export to AutoCAD/DXF</li>
            </ul>

            <h2>🏗️ Module 9: Project Work</h2>
            <ul>
              <li>G+3 Residential RCC Building</li>
              <li>G+5 Commercial Building with Shear Walls</li>
              <li>Seismic Zone Project (Response Spectrum)</li>
            </ul>

            <h2>✅ Course Outcome</h2>
            <ul>
              <li>Model & Analyze Structures</li>
              <li>Design Structural Members</li>
              <li>Prepare Professional Reports & Drawings</li>
            </ul>
          </p>
        </div>{" "}
        <button className="enquiry-btn" onClick={handleClick}>
          Download Syllabus PDF
        </button>
      </div>
    </section>
  );
}
