import React from "react";
import bgVid from "../assets/Learn. Grow. Go Global..mp4";
import "./International.css";

export default function International() {
  return (
    <div className="vid-container">
      <section className="video-overlay">
        <video src={bgVid} autoPlay loop muted></video>
      </section>

      <section className="int-section">
        <div className="int-container">
          <h1 className="int-title">
            Career Hub Technology – Expanding Horizons Internationally
          </h1>
          {/* <div className="header-underline"></div>
          <div className="int-content">
            <p className="int-text">
              At Career Hub Technology Solutions, we believe learning knows no
              boundaries. With a strong foundation in technical education and
              professional development since 2017, we are proud to extend our
              expertise to learners and professionals across borders.
            </p>
              <p className="start">
              Why Choose Career Hub for International Training?
              <ul>
                {" "}
                <li>
                  Globally relevant curriculum designed for international
                  standards
                </li>{" "}
                <li>
                  Certified Trainers with decades of combined industry and
                  academic experience
                </li>{" "}
                <li>
                  Live Online Training for students, professionals & corporate
                  clients worldwide
                </li>{" "}
                <li>
                  Custom Programs in technical, software, and soft skill domains
                </li>{" "}
                <li>
                  International Students Support – flexible schedules,
                  recordings, and mentorship
                </li>{" "}
              </ul>{" "}
              <br></br>
            </p>
          </div> */}
        </div>
      </section>
    </div>
  );
}
