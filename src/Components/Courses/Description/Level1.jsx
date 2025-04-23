import React from "react";
import CadPdf from "../../../assets/Syllabus/GERMAN A1.pdf";
import "./Description.css";
import { useNavigate } from "react-router-dom";

export default function Level1() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Front End Development",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">German A1</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            <ul>
              <li>Alphabet</li>
              <li>Numbers</li>
              <li>Days</li>
              <li>Months</li>
              <li>Seasons</li>
              <li>Part of the Day</li>
              <li>Family</li>
              <li>Body Parts</li>
              <li>Occupation</li>
              <li>Colors</li>
              <li>Hobbies</li>
              <li>Clothes</li>
              <li>Household</li>
              <li>Shapes</li>
              <li>Greetings</li>
              <li>W-Questions</li>
              <li>Time</li>
              <li>Directions</li>
              <li>Introductions</li>
              <li>Daily Routine</li>
              <li>
                <strong>GRAMMAR</strong>
              </li>
              <li>Articles</li>
              <li>Personal Pronoun</li>
              <li>Sein Forms</li>
              <li>Conjugation</li>
              <li>Possessive Article</li>
              <li>Modal Verbs</li>
              <li>Trennbar Verbs</li>
              <li>Imperativ</li>
              <li>Degrees of Comparison</li>
              <li>Present Perfect</li>
              <li>Past Tense - Haben and Sein</li>
              <li>Akkusativ and Dativ</li>
              <li>Email - Writing</li>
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
