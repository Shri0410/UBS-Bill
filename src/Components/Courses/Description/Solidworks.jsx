import React from "react";
import { useNavigate } from "react-router-dom";
import SolidworksPdf from "../../../assets/Syllabus/solidworks.pdf"; // make sure this file path exists
import "./Description.css";

export default function SolidWorks() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "SolidWorks",
        pdfFile: SolidworksPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">SOLIDWORKS</h1>
        <div className="desc-content">
          <p className="desc-text left">
            SOLIDWORKS is a powerful computer-aided design (CAD) software developed by Dassault Systèmes. It is widely used for 3D modeling, simulation, and product design in various industries, including manufacturing, engineering, and product development. SOLIDWORKS offers a range of tools and features that enable users to create, simulate, and communicate their design ideas throughout the product development process.

          <h1 className="desc-title">Syllabus</h1>

          <h2>INTRODUCTION TO SOLIDWORKS 2016</h2>
          <ul>
            <li>Siemens company & product</li>
            <li>Requirement of basic geometries for core-modelling</li>
            <li>Getting started with SolidWorks 2016 with system configuration</li>
          </ul>

          <h2>BASIC COURSE CONTENTS</h2>

          <h3>SKETCHER</h3>
          <ul>
            <li>Profile Toolbar: Different types of profiles like line, rectangle, circle, etc.</li>
            <li>Operational Toolbar: Sketching techniques, scaling, copying, moving, etc.</li>
            <li>Constraints: Linear, align, horizontal, vertical, tangent, etc.</li>
          </ul>

          <h3>PART MODELING</h3>
          <ul>
            <li>Extrude, Revolve, Sweep, Loft, Helix with add/remove conditions</li>
            <li>Dress-up features: Rib, Shell, Round, Chamfer, Draft, Dome, Hole</li>
            <li>Modelling methods: Plane offset, at angle, at point, create axis, spline, etc.</li>
            <li>Auxiliary features: Copy, Mirror, Pattern</li>
          </ul>

          <h3>ASSEMBLY</h3>
          <ul>
            <li>Bottom-Up & Top-Down Assembly techniques</li>
            <li>Constraints: Mate, Coincide, Insert, Surface and Plane references</li>
            <li>Exploded representations, package & flexible components</li>
          </ul>

          <h3>DRAFTING</h3>
          <ul>
            <li>Templates, formats, general & auxiliary views</li>
            <li>Placing dimensions and editing them</li>
            <li>Generative and Interactive Drafting (BOM and Balloons)</li>
          </ul>

          <h3>SURFACING</h3>
          <ul>
            <li>Datum elements, surface creation: Fill, Extrude, Revolve, Sweep, Loft, Blend</li>
            <li>Surface editing: Trim, Project, Wrap, Offset, Extend</li>
            <li>Solid conversion: Thicken, Remove, Merge</li>
          </ul>

          <h2>ADVANCE COURSE CONTENTS</h2>

          <h3>ADVANCE PART MODELING</h3>
          <ul>
            <li>Blend, Sweep, Parent-Child, Pattern-Dim, UDFs, Family Tables</li>
            <li>Working with external geometries, parameters, wrap</li>
          </ul>

          <h3>MECHANISM</h3>
          <ul>
            <li>Dynamic constraints: Revolute, Slider, Planar, Slot, etc.</li>
            <li>CAM and Gear setup with flexible components</li>
          </ul>

          <h3>ADVANCE DRAFTING</h3>
          <ul>
            <li>3D dimensions, tolerances, notes, BOMs, sheets, ballooning</li>
          </ul>

          <h3>SHEETMETAL</h3>
          <ul>
            <li>Sheet creation: Flat wall, Revolve wall, Blend wall, etc.</li>
            <li>Flanges, reliefs, bends, flat patterns, documentation</li>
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