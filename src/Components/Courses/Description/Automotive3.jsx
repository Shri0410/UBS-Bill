import React from "react";
import "./Description.css";

export default function Automotive3() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Tool And Die Design</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h2>What is Tool and Die Design?</h2>
            <p>
              "Tool and Die Design" is a specialized field within mechanical
              engineering and manufacturing that focuses on designing and
              developing tools, dies, molds, jigs, and fixtures used in the mass
              production of parts.
            </p>

            <h3>Tool Design involves creating:</h3>
            <ul>
              <li>
                Jigs and fixtures – to hold, support, and locate workpieces.
              </li>
              <li>
                Cutting tools – such as drills, broaches, and milling cutters.
              </li>
              <li>
                Press tools – used in forming operations (like blanking,
                piercing, bending, etc.).
              </li>
            </ul>

            <h3>Die Design typically refers to:</h3>
            <ul>
              <li>
                Sheet metal dies – for operations like blanking, piercing,
                drawing, trimming.
              </li>
              <li>Injection molds – for plastic parts.</li>
              <li>
                Forging dies – for shaping metal parts through pressure and
                heat.
              </li>
            </ul>

            <h3>Key Elements of Tool and Die Design</h3>
            <ol>
              <li>
                <strong>Material Selection</strong>
                <ul>
                  <li>Tool steels (like D2, H13)</li>
                  <li>Carbides</li>
                  <li>Hardened alloys</li>
                </ul>
              </li>
              <li>
                <strong>CAD and Simulation</strong>
                <ul>
                  <li>
                    3D modeling of tools/dies (SolidWorks, CATIA, NX, etc.)
                  </li>
                  <li>
                    Simulations for stress, wear, and process validation
                    (AutoForm, DEFORM, etc.)
                  </li>
                </ul>
              </li>
              <li>
                <strong>Manufacturing Techniques</strong>
                <ul>
                  <li>CNC machining</li>
                  <li>EDM (Electrical Discharge Machining)</li>
                  <li>Grinding</li>
                  <li>Heat treatment</li>
                </ul>
              </li>
              <li>
                <strong>Design Considerations</strong>
                <ul>
                  <li>Tolerance and fits</li>
                  <li>Clearance between punch and die</li>
                  <li>Stripper design</li>
                  <li>Material flow (especially for forming dies)</li>
                  <li>Ease of maintenance</li>
                </ul>
              </li>
            </ol>

            <h3>Applications</h3>
            <ul>
              <li>Automotive Industry</li>
              <li>Aerospace</li>
              <li>Consumer goods manufacturing</li>
              <li>Plastic product industry</li>
            </ul>
          </p>
        </div>
      </div>
    </section>
  );
}
