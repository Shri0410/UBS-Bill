import React from "react";
import CadPdf from "../../../assets/Syllabus/solidedge.pdf";
import "./Description.css";

export default function Solidedge() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Solid Edge Training</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text">
            **Master next-generation CAD design** with our **Solid Edge training
            program** at CAREER HUB TECHNOLOGY Solutions. Solid Edge, developed
            by Siemens, is a **powerful 3D CAD software** that combines
            **parametric, direct, and synchronous modeling** to enhance design
            efficiency and innovation. This course covers **3D part modeling,
            assembly design, sheet metal, drafting, and simulation**, providing
            hands-on experience with **real-world engineering projects**. You'll
            learn to **create precise and optimized designs**, enhancing your
            expertise in **mechanical and product development**. Guided by
            **industry professionals**, our structured curriculum ensures that
            you gain **practical knowledge and problem-solving skills** needed
            in industries such as **automotive, aerospace, manufacturing, and
            industrial design**. **Upgrade your design capabilities and take the
            next step in your engineering career with Solid Edge!**
            <a href={CadPdf} download>
              Download Syllabus PDF
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
