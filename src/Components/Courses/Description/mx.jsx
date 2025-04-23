import React from "react";
import { useNavigate } from "react-router-dom";
import CadPdf from "../../../assets/Syllabus/MX ROAD SYLLABUS.pdf";
import "./Description.css";

export default function mx() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "MX Road",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">MX Road</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>MX Road – Highway Design & Alignment Engineering</h1>

            <h2>📘 Module 1: Introduction</h2>
            <ul>
              <li>Road Design Principles</li>
              <li>MX Road Interface & Tools</li>
              <li>Strings, Models, Features</li>
            </ul>

            <h2>📏 Module 2: Project Setup & Base Data</h2>
            <ul>
              <li>New Project Creation</li>
              <li>Coordinate Systems</li>
              <li>Survey Data Import & DTM</li>
            </ul>

            <h2>🛤️ Module 3: Alignment Design</h2>
            <ul>
              <li>Horizontal Alignment (IP Method, Curves)</li>
              <li>Vertical Profiles (Crest, Sag Curves)</li>
            </ul>

            <h2>🧱 Module 4: Cross Section & Pavement</h2>
            <ul>
              <li>Creating Cross Sections</li>
              <li>Road Layers & Super Elevation</li>
              <li>Pavement Design (IRC:37 Basics)</li>
            </ul>

            <h2>🛠️ Module 5: Road Modeling</h2>
            <ul>
              <li>Corridors, Templates, Sub-Assemblies</li>
              <li>Medians, Shoulders, Footpaths</li>
              <li>Intersections & Junctions</li>
            </ul>

            <h2>📈 Module 6: Quantity Estimation</h2>
            <ul>
              <li>Earthwork Quantities (Cut/Fill)</li>
              <li>Cross Sections & Profiles</li>
              <li>Reports & BOQ Generation</li>
            </ul>

            <h2>🗺️ Module 7: Plan & Profile Sheets</h2>
            <ul>
              <li>Plan/Profile Creation & Annotation</li>
              <li>Export to CAD</li>
            </ul>

            <h2>🔧 Module 8: Utilities & Tools</h2>
            <ul>
              <li>Input Files & String Naming</li>
              <li>Point Control & Clipping</li>
              <li>Data Backup & Management</li>
            </ul>

            <h2>🧪 Module 9: Live Projects</h2>
            <ul>
              <li>1 km Rural Road Design</li>
              <li>Urban Road with Junctions</li>
              <li>Total Station Survey Data Use</li>
            </ul>

            <h2>✅ Course Outcome</h2>
            <ul>
              <li>Complete Highway Design using MX Road</li>
              <li>Generate Profiles, Sections & Quantities</li>
              <li>Export Drawings & Reports for DPR</li>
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
