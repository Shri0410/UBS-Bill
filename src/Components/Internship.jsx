import React from "react";
import "../Components/Courses/Description/Description.css";
import { Button } from "react-bootstrap";

export default function Internship() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Internship Program</h1>
        <div className="desc-content">
          <p className="desc-text left">

            <p>
              Are you passionate about web development and eager to turn your
              skills into a rewarding career? Our internship program is the
              perfect opportunity to learn, grow, and gain hands-on experience
              in the dynamic world of web design and development.
            </p>

            <div class="sub-section">
              <h4>Why Join Us?</h4>
              <ul>
                <li>
                  Real-World Projects: Work on live projects for real clients,
                  gaining valuable practical knowledge.
                </li>
                <li>
                  Mentorship: Learn from experienced developers and designers
                  dedicated to helping you succeed.
                </li>
                <li>
                  Skill Development: Enhance your skills with cutting-edge
                  technologies.
                </li>
                <li>
                  Networking: Build connections with professionals and
                  like-minded peers in the tech field.
                </li>
                <li>
                  Career Opportunities: Top-performing interns may be offered
                  full-time positions upon program completion.
                </li>
              </ul>
            </div>

            <div class="sub-section">
              <h4>Program Highlights</h4>
              <ul>
                <li>Duration: 3–6 months</li>
                <li>
                  Hands-On Experience: Contribute to real-world projects and
                  work alongside skilled professionals.
                </li>
                <li>
                  Collaborative Environment: Join a team that encourages
                  creativity and innovation.
                </li>
              </ul>
            </div>

            <div class="sub-section">
              <h4>Who Should Apply?</h4>
              <ul>
                <li>
                  Students or recent graduates in Computer Science, IT, Software
                  Development, or related fields.
                </li>
                <li>
                  Individuals with basic knowledge of HTML, CSS, JavaScript, and
                  Java. Familiarity with React or Vue.js is a plus.
                </li>
                <li>
                  Creative problem-solvers with a passion for tech and
                  innovation.
                </li>
              </ul>
            </div>
            <Button >
            <a href="https://forms.gle/PquFh2xVMSoHeitP9" class="btn">
              Register Now!
            </a></Button><br/>

            <div class="sub-section">
              <h4>Who Should Apply? - Non Tech</h4>
              <ul>
                <li>
                  Students or recent graduates/postgraduates in Business
                  Administration.
                </li>
                <li>
                  Basic knowledge of marketing, finance, management. Familiarity
                  with Excel, PowerPoint, and analytics tools is a plus.
                </li>
                <li>
                  Strategic thinkers with good communication skills and a drive
                  for innovation in business and leadership.
                </li>
              </ul>
            </div>
            <Button >
            <a href="https://forms.gle/PquFh2xVMSoHeitP9" class="btn">
              Register Now!
            </a></Button><br/>
          </p>
        </div>
      </div>
    </section>
  );
}
const styles = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "#fff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    color: "#333",
    fontFamily: "Arial, sans-serif",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  orange: {
    color: "#ff6b00",
  },
  paragraph: {
    lineHeight: "1.7",
    fontSize: "16px",
    marginBottom: "20px",
  },
  list: {
    marginLeft: "20px",
    paddingLeft: "15px",
    lineHeight: "1.6",
  },
  listItem: {
    marginBottom: "10px",
  },
  btn: {
    display: "inline-block",
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 18px",
    textDecoration: "none",
    borderRadius: "4px",
    fontWeight: "bold",
    marginTop: "15px",
    transition: "background-color 0.3s ease",
  },
  subSection: {
    marginTop: "30px",
  },
  heading: {
    color: "#ff6b00",
  },
};
