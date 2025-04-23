import React from "react";
import CatiaPdf from "../../../assets/Syllabus/Catia.pdf";
import { useNavigate } from "react-router-dom";
import "./Description.css";

export default function Catia() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Catia",
        pdfFile: CatiaPdf,
      },
    });
  };
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">CATIA</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            CATIA (Computer-Aided Three-Dimensional Interactive Application) is
            a comprehensive computer-aided design (CAD), computer-aided
            engineering (CAE), and computer-aided manufacturing (CAM) software
            developed by Dassault Systèmes. CATIA is widely used in various
            industries for product design, engineering, and manufacturing. It
            provides a suite of tools for designing and modeling in three
            dimensions, enabling users to create, simulate, and analyze complex
            3D models of products and systems. Here are key aspects of CATIA:
            <h2>Introduction</h2>
            <ul>
              <li>
                CATIA (Computer Aided Three Dimensional Interactive Application)
                - Dassault Systems Company & Product
              </li>
              <li>
                Requirement of basic geometries for core-modelling & surfacing
              </li>
              <li>
                Getting started with CATIA V5 R20 with system configuration
              </li>
            </ul>
            <h2>Basic Course Contents</h2>
            <h3>Sketcher</h3>
            <ul>
              <li>
                <strong>Profile Toolbar:</strong> Different types of profiles,
                CATIA interface, concept of parametric profiles like line,
                rectangle, circle, etc.
              </li>
              <li>
                <strong>Operational Toolbar:</strong> Sketching techniques –
                scaling, copying, moving, rotating, offset, etc.
              </li>
              <li>
                <strong>Constraints:</strong> Dimensional constraints (linear,
                aligned), geometric constraints (horizontal, vertical, tangent,
                etc.)
              </li>
            </ul>
            <h3>Part Modeling</h3>
            <ul>
              <li>
                Feature creation: Pad, Pocket, Multi Pad, Multi Pocket, Draft,
                Filleted Pad, Hole, Shaft, Rib, Groove, Slot, etc.
              </li>
              <li>
                Dress-up features: Shell, Thickness, Round, Chamfer, Draft,
                Replace Face, Remove Face, etc.
              </li>
              <li>
                Modeling methods: Plane offset, plane at angle/point, axis
                creation, coordinate system, line, point, etc.
              </li>
              <li>Auxiliary features: Mirror, Pattern, etc.</li>
            </ul>
            <h3>Assembly</h3>
            <ul>
              <li>Types of Assembly: Bottom-up and Top-down assembly</li>
              <li>
                <strong>Bottom-up:</strong> Constraints like Mate, Align,
                Insert; working with packages, exploded views
              </li>
              <li>
                <strong>Top-down:</strong> Reference-based assembly for large
                assemblies, surface/plane referencing
              </li>
            </ul>
            <h3>Drafting</h3>
            <ul>
              <li>
                Introduction to drafting, drawing with/without template,
                projection views, placing dimensions
              </li>
              <li>
                <strong>Types:</strong>
              </li>
              <ul>
                <li>
                  <strong>Generative Drafting:</strong> Orthographic
                  projections, isometric view for manufacturing
                </li>
                <li>
                  <strong>Interactive Drafting:</strong> Assembly views with BOM
                  and balloons for assembly line
                </li>
              </ul>
            </ul>
            <h2>Advance Course Contents</h2>
            <h3>Advanced Part Modeling</h3>
            <ul>
              <li>
                Boolean operations, surface-based features, parent-child
                relationships
              </li>
              <li>
                Design tables, catalogs, parameterization, simplified
                representations, formulas
              </li>
              <li>External geometry and replication features</li>
            </ul>
            <h3>Mechanism</h3>
            <ul>
              <li>
                Dynamic constraints and joints: Revolute, Prismatic,
                Cylindrical, Screw, Rigid, Spherical, Universal, etc.
              </li>
              <li>
                Working with packages, visual connections (CAM, gear, etc.)
              </li>
            </ul>
            <h3>Advanced Drafting</h3>
            <ul>
              <li>
                3D view dimensions, tolerances, notes, drafting tools, BOM,
                balloons
              </li>
            </ul>
            <h3>Sheet Metal</h3>
            <ul>
              <li>
                Wall creation (flat, base, edge, swept, conical), extrusions,
                flanges, rolled walls, folding/unfolding
              </li>
              <li>
                Stamping features: Bead, louver, flange cutout, stiffening rib,
                etc.
              </li>
            </ul>
            <h3>Surfacing</h3>
            <ul>
              <li>
                Wireframe generation: Lines, splines, projection/combination
                curves, helix
              </li>
              <li>
                Surface creation: Extrude, revolve, loft, blend, fill,
                multi-section, spherical, cylindrical
              </li>
              <li>
                Surface operations: Join, split, trim, heal, scale, project,
                extrapolate, convert solid to surface
              </li>
              <li>
                Solidifying surface models: Adding thickness, sewing to solids
              </li>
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