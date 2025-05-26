import React from "react";
import cafeMenu from "../../assets/outlets/OutletP/lms.png";
import "./LMS.css";

export default function LMS() {
  return (
    <div>
      <div className="lms-container" style={{marginTop : "25px"}}>
        <div className="lms-image">
          <img src={cafeMenu} alt="Cafe Menu" style={{height : "100%"}}/>
        </div>

        <div className="lms-content">
          <h2>Learning Management System (LMS)</h2>
          <p>
            Our Learning Management System is a powerful, cloud-based platform
            designed to streamline and enhance the educational experience for
            institutions, training centers, and corporate organizations.
          </p>
          <p>
            The LMS empowers educators and administrators to manage and deliver
            courses efficiently with features like online classes, assessments,
            attendance tracking, progress analytics, content management,
            certification, and interactive learning tools. It supports blended
            learning, virtual classrooms, and mobile learning for seamless
            education anytime, anywhere.
          </p>
          <p>
            Trusted by 1000+ institutions and organizations across multiple
            cities, our LMS is the ideal solution for digital learning and
            training management.
          </p>
        </div>
      </div>
    </div>
  );
}
