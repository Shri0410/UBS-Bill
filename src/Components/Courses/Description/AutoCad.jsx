import React from "react";
import { useNavigate } from "react-router-dom";
import CadPdf from "../../../assets/Syllabus/autocad.pdf";
import "./Description.css";

export default function AutoCad() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "AutoCAD",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">AUTO CAD</h1>
        <div className="desc-content">
          <p className="desc-text left">
            "Mechanical AutoCAD" typically refers to the use of AutoCAD software
            specifically within the field of mechanical engineering. AutoCAD is
            a computer-aided design (CAD) software developed by Autodesk, and
            it's widely used in various engineering disciplines, including
            mechanical engineering. When people refer to "Mechanical AutoCAD,"
            they are often highlighting the use of AutoCAD for designing and
            drafting mechanical components, systems, and machinery.
          
            <h1 className="desc-title">Syllabus</h1>

            <h2>Introduction</h2>
            <ul>
              <li>Auto Desk Company & Products</li>
              <li>CAD History</li>
              <li>
                Co-Ordinate Systems – Absolute & Relative (Further Into
                Rectangular & Polar)
              </li>
              <li>Basics Of Geometry</li>
              <li>Getting Started With AutoCAD & System Configuration</li>
            </ul>

            <h2>Getting Started With AutoCAD</h2>
            <ul>
              <li>Starting AutoCAD</li>
              <li>AutoCAD Screen Components</li>
              <li>Drawing Area, Command Window, Application Status Bar</li>
              <li>Drawing Status Bar</li>
              <li>Status Bar Tray Options Like Ortho, Snap, Osnap, Grid</li>
              <li>Invoking Commands In AutoCAD</li>
              <li>AutoCAD Dialog Boxes</li>
              <li>Starting A New Drawing, Open A Drawing</li>
              <li>Use A Template, Wizard & Creating A New Workspace</li>
              <li>Saving Your Work, Drawing Save As Dialog Box</li>
              <li>Closing A Drawing, Opening An Existing Drawing</li>
              <li>
                Understanding The Concept Of Sheet Sets, Creating A Sheet Set,
                Adding A Subset
              </li>
              <li>Mouse & Keyboard Navigation</li>
            </ul>

            <h2>Editing Drawing</h2>
            <ul>
              <li>Move & Rotate</li>
              <li>Copy, Copy With Base Point And Pasting</li>
              <li>Trim, Extend, Lengthen & Break</li>
              <li>Scaling, Offset, Mirror</li>
              <li>Rectangular & Polar Array</li>
              <li>Use Of Grips To Modify Sketch Objects</li>
            </ul>

            <h2>Creating Other Features</h2>
            <ul>
              <li>Creating Hatch Patterns</li>
              <li>
                Line Type Definitions, Properties (Line Type, Line Colour, Line
                Weight)
              </li>
              <li>Layers</li>
              <li>Blocks</li>
              <li>Texts And Tables</li>
              <li>Inserting External Objects (OLE)</li>
            </ul>

            <h2>Basic Dimensioning, Geometric Dimensioning, And Tolerance</h2>
            <ul>
              <li>Linear Dimensions</li>
              <li>Aligned Dimension</li>
              <li>Arc Length Dimensions</li>
              <li>Angular Dimensions</li>
              <li>Baseline Dimension</li>
              <li>Continued Dimensions</li>
              <li>Diameter Dimensions, Jogged Dimensions, Radius Dimensions</li>
              <li>Generating Centre Marks And Centre Lines</li>
              <li>Creating Ordinate Dimensions</li>
              <li>Leaders</li>
              <li>Editing Dimensions Using Editing Tools</li>
              <li>Editing Dimensions With Grips</li>
              <li>Editing Dimensions Using The PROPERTIES Palette</li>
            </ul>

            <h2>Basics Of 3D</h2>
            <ul>
              <li>UCS & Region Command</li>
              <li>3D Solid Commands Like Extrude, Revolve, Sweep, Loft</li>
              <li>Editing Commands Like Slice, Section, Interface</li>
              <li>Booleans Operations Having Add, Subtract And Interference</li>
              <li>
                Basic Rendering Like Applying Material, Background, Lights And
                Camera
              </li>
            </ul>

            <h2>Printing / Plotting</h2>
            <ul>
              <li>Templates</li>
              <li>Viewports</li>
              <li>Paper Setup</li>
              <li>Printer Setup</li>
            </ul>
            </p>
          </div>
          <button className="enquiry-btn" onClick={handleClick}>
            Download Syllabus PDF
          </button>
     
        </div>
    </section>
  );
}
