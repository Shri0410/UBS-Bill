import React from "react";
import { useNavigate } from "react-router-dom";
import FrontendPdf from "../../../assets/Syllabus/frontend.pdf";
import "./Description.css";

export default function FrontEnd() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Front End Development",
        pdfFile: FrontendPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Front End Development</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            This course covers the core technologies of front-end development including HTML, CSS, JavaScript, jQuery, and Bootstrap, along with an overview of AngularJS and a complete web development project.
          

          <h2>HTML 4 and HTML 5</h2>
          <ul>
            <li>Introduction of HTML</li>
            <li>Tags, Elements and Attributes</li>
            <li>Basic syntax</li>
            <li>Table, List, Forms</li>
            <li>Structure of HTML4 and HTML5</li>
            <li>Semantic and non-semantic tags</li>
            <li>HTML5 Features, New Input types, Form attributes</li>
            <li>SVG, Canvas, Audio & Video Tag</li>
          </ul>

          <h2>CSS (Cascading Style Sheets)</h2>
          <ul>
            <li>Attributes (ID, Class, Style, Title)</li>
            <li>CSS Types (Inline, Internal, External)</li>
            <li>Box Model, Display & Position Properties</li>
            <li>Z-index, Visibility</li>
            <li>Combinators & Pseudo-classes/elements</li>
            <li>Static Web Pages, Viewport Meta tag</li>
          </ul>

          <h2>CSS3</h2>
          <ul>
            <li>Backgrounds & Multiple Backgrounds</li>
            <li>Font Features & Online Fonts</li>
            <li>Text Effects & Box Effects</li>
            <li>Linear & Radial Gradients</li>
            <li>Transition, Transform, Animation</li>
            <li>Media Queries</li>
          </ul>

          <h2>Bootstrap</h2>
          <ul>
            <li>Responsive Design Introduction</li>
            <li>Typography, Tables, Images, Buttons</li>
            <li>Grid Structure, Forms</li>
            <li>Jumbotron, Well, Panel</li>
            <li>Navbar, Nav Tabs, Carousel</li>
            <li>Responsive Web Page Development</li>
          </ul>

          <h2>JavaScript</h2>
          <ul>
            <li>Introduction, Use Cases, Variables, Keywords</li>
            <li>Data Types, Conditions, Loops</li>
            <li>Switch, Functions, setTimeout/setInterval</li>
            <li>HTML DOM & Document Object Manipulation</li>
            <li>Changing/Adding/Deleting Elements</li>
            <li>Arrays, Objects & Access Methods</li>
            <li>Object Creation (Literal, Constructor)</li>
            <li>Prototype, Validations, Events</li>
          </ul>

          <h2>jQuery</h2>
          <ul>
            <li>Introduction & Setup</li>
            <li>Selectors (Basic, Precise, Combination)</li>
            <li>Hierarchy Selectors & Filters</li>
            <li>Dropdown Handling, DOM Traversal</li>
            <li>Event Handling (Attach, Detach, Trigger)</li>
            <li>HTML Manipulation, AJAX with jQuery</li>
            <li>Use and Benefits of JSON</li>
          </ul>

          <h2>Overview of AngularJS</h2>
          <ul>
            <li>Basic Introduction to AngularJS</li>
          </ul>

          <h2>Project</h2>
          <ul>
            <li>Static Web App Development from scratch</li>
            <li>Hosting the Project</li>
          </ul>

          <p>
            <strong>CAREER HUB TECHNOLOGY</strong> provides this in-depth Front End Development course to help students build modern and responsive web applications with real-world skills.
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