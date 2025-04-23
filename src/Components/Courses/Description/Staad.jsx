import React from "react";
import { useNavigate } from "react-router-dom";
import CadPdf from "../../../assets/Syllabus/STAADPRO SYLLABUS.pdf";
import "./Description.css";

export default function Staad() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Staad Pro",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Staad Pro</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>STAAD.Pro – Structural Analysis & Design</h1>

            <h2>📘 Module 1: Introduction</h2>
            <ul>
              <li>Structural Analysis Concepts</li>
              <li>STAAD.Pro Interface & Navigation</li>
              <li>Structure Types: Truss, Frame, Surface, Solid</li>
            </ul>

            <h2>📐 Module 2: Model Generation</h2>
            <ul>
              <li>Nodes, Beams, Plates, Solids</li>
              <li>Supports: Pinned, Fixed, Roller</li>
              <li>GUI & Command File Input</li>
            </ul>

            <h2>📏 Module 3: Properties & Specs</h2>
            <ul>
              <li>Materials: Concrete, Steel</li>
              <li>Sections: ISMB, ISHB, RCC</li>
              <li>Specs: Releases, Offsets, Truss, Cable</li>
            </ul>

            <h2>🧱 Module 4: Load Application</h2>
            <ul>
              <li>DL, LL, WL, EQ</li>
              <li>Manual & Auto Load Combinations</li>
              <li>Assigning Loads: Nodal, Member, Floor</li>
            </ul>

            <h2>⚙️ Module 5: Analysis</h2>
            <ul>
              <li>Static & Dynamic Analysis</li>
              <li>2D/3D Frame Analysis</li>
              <li>Shear, Moment, Axial, Deflection</li>
            </ul>

            <h2>🧮 Module 6: Structural Design</h2>
            <ul>
              <li>RCC (IS 456) & Steel (IS 800) Design</li>
              <li>Beams, Columns, Slabs, Plates</li>
              <li>Staircase & Shear Wall Design</li>
            </ul>

            <h2>🌍 Module 7: Seismic & Wind</h2>
            <ul>
              <li>EQ Loads (IS 1893), Wind Loads (IS 875)</li>
              <li>Response Spectrum, Wind Load Tool</li>
            </ul>

            <h2>🧰 Module 8: Foundation Design</h2>
            <ul>
              <li>Footings: Isolated, Combined</li>
              <li>Pedestals, Export to STAAD Foundation</li>
            </ul>

            <h2>📤 Module 9: Reports & Detailing</h2>
            <ul>
              <li>Design & Analysis Reports</li>
              <li>DXF Drawing Export & Reinforcement Details</li>
            </ul>

            <h2>🧪 Module 10: Real-Time Projects</h2>
            <ul>
              <li>G+2 RCC Building</li>
              <li>Steel Shed with Bracing</li>
              <li>Seismic Design in Zone III/IV</li>
            </ul>

            <h2>✅ Learning Outcomes</h2>
            <ul>
              <li>Complete Structural Modeling & Design</li>
              <li>Result Interpretation & Detailing</li>
              <li>Exporting Reports & Drawings</li>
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
