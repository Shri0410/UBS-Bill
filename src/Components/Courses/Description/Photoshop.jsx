import React from "react";
import { useNavigate } from "react-router-dom";
import PhotoshopPdf from "../../../assets/Syllabus/PHOTOSHOP 1.pdf";
import "./Description.css";

export default function Photoshop() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Photoshop",
        pdfFile: PhotoshopPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Photoshop</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            Adobe Photoshop is the industry standard for digital image editing and graphic design.
            This course is designed to teach you everything from basic image adjustments to advanced photo manipulation techniques.
            Whether you're aiming for professional design skills or just want to enhance your visual content creation, this course covers it all.
          

          <h2>Learning Objectives</h2>
          <ul>
            <li>Getting Acquainted with Photoshop</li>
            <li>Basic Image Manipulation</li>
            <li>Color Basics</li>
            <li>Painting Tools</li>
            <li>Brush Settings</li>
            <li>Making Selections</li>
            <li>Filling and Stroking</li>
            <li>Layers</li>
            <li>Advanced Layers</li>
            <li>Text</li>
            <li>Drawing</li>
            <li>Using Channels and Masking</li>
            <li>Manipulating Images</li>
            <li>Getting to Know the Work Area</li>
            <li>Using Adobe Bridge</li>
            <li>Basic Photo Corrections</li>
            <li>Retouching and Repairing</li>
            <li>Working with Selections</li>
            <li>Layer Basics</li>
            <li>Masks and Channels</li>
            <li>Correcting and Enhancing Digital Photographs</li>
            <li>Typographic Design</li>
            <li>Vector Drawing Techniques</li>
            <li>Advanced Layer Techniques</li>
            <li>Vector Compositing</li>
            <li>Creating Links Within an Image</li>
            <li>Creating Rollover Web Visuals</li>
            <li>Animating GIF Images for the Web</li>
            <li>Producing and Printing Consistent Color</li>
          </ul>

          <p>
            <strong>CAREER HUB TECHNOLOGY</strong> provides industry-relevant Photoshop training that builds your visual storytelling and design skills, making you job-ready in the digital design space.
          </p>
          </p>
        </div>

        <button className="enquiry-btn" onClick={handleClick}>
          Download Syllabus PDF
        </button>
      </div>
    </section>
  );
}