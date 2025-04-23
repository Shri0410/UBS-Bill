import React from "react";
import { useNavigate } from "react-router-dom";
import NxPdf from "../../../assets/Syllabus/nx12.pdf";
import "./Description.css";

export default function NxTraininng() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "NX CAD",
        pdfFile: NxPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">NX CAD</h1>
        <div className="desc-content">
          <p className="desc-text left">
            NX, also known as Siemens NX or NX CAD, is a comprehensive suite of computer-aided design 
            (CAD), computer-aided engineering (CAE), and computer-aided manufacturing (CAM) applications 
            developed by Siemens Digital Industries Software. It is widely used in various industries, including 
            aerospace, automotive, machinery, and electronics, for product design, simulation, and manufacturing.

            <h1 className="desc-title">Syllabus</h1>

            <h2>SKETCHER</h2>
            <ul>
              <li>Creating Sketches – Profile, Line, Arc, Circle, Fillet, Chamfer, Rectangle, Polygon, Studio Spline, Fit Spline, Ellipse, Conic</li>
              <li>Editing Sketches – Quick Trim, Extend, Make Corner, Offset, Pattern, Mirror, Intersection, Derived Lines</li>
              <li>Constraints – Geometric, Dimensional, Auto Constraint, Animate Dimension</li>
            </ul>

            <h2>PART MODELING</h2>
            <ul>
              <li>Basic Terminologies and Feature Modeling Concepts</li>
              <li>Datum CSYS, Datum Planes, Units, Extrude, Revolve, Offset</li>
              <li>Primitives: Block, Cylinder, Cone, Sphere</li>
              <li>Holes, Boss, Pocket, Pad, Emboss, Slots, Grooves</li>
              <li>Shell, Draft, Thread, Dart, Boolean Operations</li>
              <li>Instance Features, Mirror, Pattern, Trim, Split, Replay, Expressions</li>
            </ul>

            <h2>ASSEMBLY MODELING</h2>
            <ul>
              <li>Bottom-Up and Top-Down Assembly Approaches</li>
              <li>Assembly Constraints – Angle, Bond, Centre, Concentric, Distance, Fit, Parallel, Perpendicular, Touch Align</li>
              <li>Component Arrays – Linear, Circular, Feature Instance</li>
            </ul>

            <h2>DRAWING</h2>
            <ul>
              <li>Inserting and Editing Sheets</li>
              <li>Base View, Projected View, Section Views (Simple, Stepped, Half, Revolved, etc.)</li>
              <li>Detail View, Broken View, Crop View, Align/Move Views</li>
              <li>Hide/Show Components, Drafting GUI and Standards</li>
            </ul>

            <h2>SURFACE MODELING</h2>
            <ul>
              <li>Extrude, Revolve, Ruled, Studio, Through Curve Mesh</li>
              <li>Section Surfaces, N-sided Surface, Surface from Curves</li>
              <li>Offset, Trim, Extend, Wrap, Merge, Convert to Solid</li>
            </ul>

            <h2>SHEET METAL DESIGN</h2>
            <ul>
              <li>Base Feature, Tabs, Flanges, Lofted Flanges, Hem Flange</li>
              <li>Bend, Unbend, Rebend, Jog</li>
              <li>Converting Solid to Sheet Metal, Flat Pattern</li>
              <li>Punch Operations – Dimple, Louver, Drawn Cutout, Bead, Gusset</li>
              <li>Corner Definitions – Break, Chamfer, Closed</li>
              <li>Editing – Radius, Angles, Neutral Factor</li>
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