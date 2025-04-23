import React from "react";
import { useNavigate } from "react-router-dom";
import CreoPdf from "../../../assets/Syllabus/Creo.pdf";
import "./Description.css";

export default function Creo() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Mechanical Creo 3.0",
        pdfFile: CreoPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">MECHANICAL CREO 3.0</h1>
        <div className="desc-content">
          <p className="desc-text left">
            As per the requirement of manufacturing processes with interactive non-conventional methods, Graphix Technologies has designed this Mechanical Creo 3.0 training for new users who want to become proficient in Creo 3.0. This course helps learners quickly grasp core-modelling skills through practical topics.

            <h1 className="desc-title">Syllabus</h1>

            <h2>Introduction to Pro-E Wildfire 4.0</h2>
            <ul>
              <li>PTC Company & Product Overview</li>
              <li>Basic Geometries for Core-Modelling</li>
              <li>Getting Started with System Configuration</li>
            </ul>

            <h2>Sketcher</h2>
            <ul>
              <li>Profile Toolbar: Line, Rectangle, Circle, etc.</li>
              <li>Operational Toolbar: Scaling, Copying, Moving</li>
              <li>Constraints: Dimensional & Geometric (Strong & Weak)</li>
            </ul>

            <h2>Part Modeling</h2>
            <ul>
              <li>Extrude, Revolve, Sweep, Blend, Helical Sweep</li>
              <li>Dress-up Features: Rib, Shell, Round, Hole, Chamfer</li>
              <li>Planes, Axis, Co-ordinate Systems, Auxiliary Features</li>
              <li>Patterns, Mirror, Group, UDF, Parameters</li>
            </ul>

            <h2>Assembly</h2>
            <ul>
              <li>Bottom-Up & Top-Down Approaches</li>
              <li>Assembly Constraints: Mate, Align, Insert</li>
              <li>Exploded Representation & Flexible Components</li>
            </ul>

            <h2>Drafting</h2>
            <ul>
              <li>Drawing with/without Template</li>
              <li>Generative & Interactive Drafting</li>
              <li>Bill of Materials & Balloons</li>
            </ul>

            <h2>Surfacing</h2>
            <ul>
              <li>Datum Features: Curves, Points, Coordinate Systems</li>
              <li>Surface Types: Fill, Sweep, Blend, Offset, Extend</li>
              <li>Editing: Trim, Wrap, Project</li>
              <li>Solid Conversion: Thicken, Remove, Solidify</li>
            </ul>

            <h2>Advanced Part Modeling</h2>
            <ul>
              <li>Parent-Child Relationship, Family Tables</li>
              <li>Wrap, External Geometries, Warp, Piping</li>
            </ul>

            <h2>Mechanism</h2>
            <ul>
              <li>Dynamic Constraints: Pin, Slider, Planar</li>
              <li>Connections: Gear, Cam</li>
            </ul>

            <h2>Advanced Drafting</h2>
            <ul>
              <li>3D Views, Tolerances, BOM, Balloons</li>
            </ul>

            <h2>Sheet Metal</h2>
            <ul>
              <li>Flat Wall, Flange, Bend, Unbend</li>
              <li>Reliefs, Cuts, Flat Pattern Creation</li>
            </ul>

            <h2>GD&T (Geometric Dimensioning and Tolerancing)</h2>
            <ul>
              <li>ASME Standards, Datum References</li>
              <li>GD&T Symbols, Tolerances, Material Conditions</li>
              <li>Conversion Charts for Tolerances</li>
            </ul>

            <h2>Data Translation</h2>
            <ul>
              <li>Exporting to IGES, STEP, .wrl, .sti formats</li>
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