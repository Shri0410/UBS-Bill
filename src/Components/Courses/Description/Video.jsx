import React from "react";
import { useNavigate } from "react-router-dom";
import VideoEditingPdf from "../../../assets/Syllabus/Video Editing Syllabus.pdf"; // Update path if needed
import "./Description.css";

export default function Video() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Video Editing",
        pdfFile: VideoEditingPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Video Editing</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            The Video Editing course by <strong>CAREER HUB TECHNOLOGY</strong> provides a complete guide to creating engaging video content for platforms like YouTube, Instagram, and professional media. Students will learn cutting-edge tools, creative techniques, and practical workflows used by top editors in the industry.

            <h2>Learning Objectives</h2>
            <ul>
              <li>Understand core video and audio formats and editing concepts</li>
              <li>Master Adobe Premiere Pro for non-linear video editing</li>
              <li>Apply audio mixing, visual effects, and motion graphics</li>
              <li>Produce high-quality social media and cinematic content</li>
              <li>Build a professional portfolio and learn freelance workflows</li>
            </ul>

            <h2>Course Syllabus</h2>
            <ol>
              <li>Introduction to Video Editing</li>
              <li>Fundamentals of Video & Audio</li>
              <li>Video Editing Software Overview</li>
              <li>Interface & Tools</li>
              <li>Basic Editing Techniques</li>
              <li>Text & Titles</li>
              <li>Audio Editing</li>
              <li>Color Correction & Grading</li>
              <li>Visual Effects (VFX) Basics</li>
              <li>Advanced Editing Techniques</li>
              <li>Exporting & Rendering</li>
              <li>YouTube & Social Media Video Formats</li>
              <li>Project Work</li>
              <li>Freelancing & Career Guidance</li>
            </ol>

            <p>
              Whether you're planning to become a content creator, YouTuber, freelance editor, or media professional, this course provides hands-on experience with real-world editing projects and client-based simulations.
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
