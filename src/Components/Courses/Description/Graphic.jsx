import React from "react";
import CadPdf from "../../../assets/Syllabus/graphic.pdf";
import "./Description.css";

export default function Graphic() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">GRAPHIC DESIGNING</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text">
            **Unlock your creativity and master the art of visual
            communication** with our **Graphic Designing course** at CAREER HUB
            TECHNOLOGY Solutions. This course is designed for **beginners and
            professionals** looking to develop their skills in **digital design,
            branding, and visual storytelling**. You will learn industry-leading
            tools like **Adobe Photoshop, Illustrator, CorelDRAW, and
            InDesign**, covering topics such as **logo design, social media
            graphics, UI/UX design, typography, color theory, and print media
            design**. Our **hands-on projects and real-world assignments**
            ensure you gain practical experience and build a strong **design
            portfolio**. Whether you want to become a **freelance designer, work
            in advertising, or create your own brand**, this course will provide
            you with **essential design principles and techniques** to excel in
            the creative industry. **Join our Graphic Designing program and
            bring your ideas to life with stunning visuals!**
            <a href={CadPdf} download>
              Download Syllabus PDF
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
