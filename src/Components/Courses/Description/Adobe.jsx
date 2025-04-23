import React from "react";
import { useNavigate } from "react-router-dom";
import PremierePdf from "../../../assets/Syllabus/Adobe.pdf"; // adjust path if needed
import "./Description.css";

export default function Adobe() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Adobe Premiere Pro",
        pdfFile: PremierePdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Adobe Premiere Pro</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            Adobe Premiere Pro is the industry-standard video editing software used for everything from YouTube videos to feature films. This course covers the fundamentals of video editing and takes you through advanced skills with hands-on learning.

            <h2>Learning Objectives</h2>
            <ul>
              <li>Create a project and import a clip</li>
              <li>Explore Premiere Pro panels</li>
              <li>Learn editing skills</li>
              <li>Work with graphics and titles</li>
              <li>Adjust the timing of your edit</li>
              <li>Change the look of your clips</li>
              <li>Add effects</li>
              <li>Work with audio</li>
              <li>Work with your clips</li>
              <li>Share your created movie</li>
              <li>Start your video editing project</li>
              <li>Beginner tips for Premiere Pro</li>
              <li>Learn five editing basics in Premiere Pro</li>
              <li>Essentials of video editing</li>
              <li>The essence of storytelling</li>
              <li>Sweeten your audio</li>
              <li>Foundations of color correction</li>
              <li>Reframe videos for social media</li>
              <li>Perfect your audio</li>
              <li>Make your video stand out with better color</li>
              <li>Add impact with graphics</li>
              <li>Import with the Media Browser</li>
              <li>Import media directly</li>
              <li>Relink offline clips</li>
              <li>Work with multi-layered Photoshop files</li>
              <li>Handle mixed footage and frame rates</li>
              <li>Export video in multiple formats</li>
              <li>Customize timeline track controls</li>
              <li>Select, delete, or ripple-delete clips</li>
              <li>Streamline editing with timeline-based techniques</li>
              <li>Remove jump cuts</li>
              <li>Quickly edit with touch and gestures</li>
            </ul>

            <p>
              <strong>CAREER HUB TECHNOLOGY</strong> empowers you with Premiere Pro skills to create professional-quality videos and become a pro in visual storytelling and content creation.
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