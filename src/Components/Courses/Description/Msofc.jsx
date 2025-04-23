import React from "react";
import { useNavigate } from "react-router-dom";
import MsOfficePdf from "../../../assets/Syllabus/ms-office.pdf"; // Adjust path as needed
import "./Description.css";

export default function Msofc() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "BASIC COMPUTER",
        pdfFile: MsOfficePdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">BASIC COMPUTER</h1>
        <div className="desc-content">
          <p className="desc-text left">
            Microsoft Office is a suite of productivity tools that includes several applications, each serving a specific purpose. Its widespread use and comprehensive feature set make it essential for both individuals and businesses.

            <h2>MS Windows & Computer Basics</h2>
            <ul>
              <li>Computer Basics, Creating Folder, Paint</li>
              <li>Directories, Input & Output Units</li>
              <li>CPU, Hardware, Software</li>
              <li>Windows Shortcut Keys</li>
              <li>Hard Disk, RAM, Motherboard</li>
            </ul>

            <h2>MS Word</h2>
            <ul>
              <li>Document Creation, Editing, and Formatting</li>
              <li>Templates, Page Layout, and Professional Presentation</li>
              <li>Track Changes and Collaboration Tools</li>
              <li>Spell and Grammar Checking</li>
              <li>Mail Merge and Index Automation</li>
              <li>Integration with Excel and PowerPoint</li>
              <li>Versatile Document Support</li>
            </ul>

            <h2>MS Excel</h2>
            <ul>
              <li>Interface and Worksheets</li>
              <li>Formulas, Functions (SUM, AVERAGE, IF, VLOOKUP)</li>
              <li>Charts, Graphs, Sorting & Filtering</li>
              <li>Data Validation and Conditional Formatting</li>
              <li>Cell Referencing (Relative, Absolute, Mixed)</li>
              <li>Sheet Protection and Security</li>
            </ul>

            <h2>MS PowerPoint</h2>
            <ul>
              <li>Slide Creation and Visual Storytelling</li>
              <li>Business, Educational, and Professional Use</li>
              <li>Custom Themes, Transitions, and Animations</li>
              <li>Integration with Word and Excel</li>
              <li>Exporting and Collaboration Features</li>
            </ul>

            <h2>Internet & Email</h2>
            <ul>
              <li>Information Access, E-Commerce, and Communication</li>
              <li>Email as Communication, Documentation, and Collaboration Tool</li>
              <li>Marketing and Information Sharing</li>
            </ul>

            <h2>Security</h2>
            <ul>
              <li>Data Protection and Privacy</li>
              <li>Online Transaction Safety</li>
              <li>Cyber Threat Defense and Network Security</li>
              <li>Backup and Disaster Recovery</li>
            </ul>

            <h2>Tally Exams & Certification</h2>
            <p>
              Careerhub Technology Certification is globally accredited and adds value to your resume. Our certification is awarded after the successful completion of theoretical and practical sessions, preparing both freshers and professionals for top job roles in major MNCs.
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