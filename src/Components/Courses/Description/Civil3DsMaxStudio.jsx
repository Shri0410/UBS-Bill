import React from "react";
import { useNavigate } from "react-router-dom";
import CadPdf from "../../../assets/Syllabus/CIVIL 3Ds Max Studio.pdf"; // Replace with actual PDF path
import "./Description.css";

export default function Civil3DsMaxStudio() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Civil 3D",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">CIVIL 3D</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>3ds Max Civil & Architectural Training Overview</h1>

            <h2>Introduction</h2>
            <ul>
              <li>Overview of 3ds Max</li>
              <li>Applications in Civil & Engineering Fields</li>
              <li>Interface, Timeline, Units, Ports</li>
            </ul>

            <h2>Basic Modeling & Tools</h2>
            <ul>
              <li>Standard & Extended Primitives</li>
              <li>Toolbars: Select, Mirror, Snaps</li>
              <li>Navigation & Tab Panels</li>
              <li>Exercises: Hut, Garden, Walls, Arcs</li>
            </ul>

            <h2>Architectural Elements</h2>
            <ul>
              <li>Doors, Windows, Stairs, Railings</li>
              <li>Cloning, Array, Layers, Grouping</li>
              <li>Interior Modeling: Furniture, Kitchen</li>
            </ul>

            <h2>Modifiers & Parametric Modeling</h2>
            <ul>
              <li>Bend, Taper, Twist, Shell, Noise</li>
              <li>Loft, Lathe, Boolean Operations</li>
              <li>Editable Splines & Vertex Editing</li>
            </ul>

            <h2>AutoCAD Integration</h2>
            <ul>
              <li>Import/Export 2D & 3D Files</li>
              <li>Creating 3D from AutoCAD Plans</li>
            </ul>

            <h2>Advanced Modeling Techniques</h2>
            <ul>
              <li>Editable Poly, Patch, Nurms</li>
              <li>Modeling Pillars, Projections, Curtains</li>
            </ul>

            <h2>Materials & Textures</h2>
            <ul>
              <li>Material Editor, Bitmaps, UVW Mapping</li>
              <li>Reflection, Glossiness, Multi-Materials</li>
              <li>Interior & Exterior Texturing</li>
            </ul>

            <h2>Lighting & Camera</h2>
            <ul>
              <li>Types of Lights: Omni, Spot, Directional</li>
              <li>Lighting Interiors & Exteriors</li>
              <li>Free & Target Cameras, Animation</li>
            </ul>

            <h2>Animation & Rendering</h2>
            <ul>
              <li>Walkthroughs, Path Animation</li>
              <li>Frame Rates, Time Config</li>
              <li>Render Settings: Scanline, Mental Ray</li>
              <li>Still Images & AVI Movie Outputs</li>
            </ul>

            <h2>Visual Effects</h2>
            <ul>
              <li>Video Post Effects, Glow, Filters</li>
              <li>Particle Systems: Fire, Smoke, Water</li>
              <li>Lens Effects & Night Scenes</li>
            </ul>

            <h2>Project Work</h2>
            <ul>
              <li>Interior & Exterior Planning</li>
              <li>Furniture Placement, Texturing</li>
              <li>Final Rendering & Walkthrough Creation</li>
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
