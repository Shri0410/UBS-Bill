import React from "react";
import { Link } from "react-router-dom";
import "../Components/Inter.css";
import "../Layouts/Navbar.css";

const courses = [
  {
    name: "Foreign Language",
    subcourses: [
      { name: "German A1", path: "/level1" },
    //   { name: "German A2", path: "/level2" },
      { name: "Japanese", path: "/japan" },
    ],
  },
  {
    name: "Dubai Visa",
    subcourses: [
      { name: "Tourist Visa", path: "/tvisa" },
      { name: "Work Visa", path: "/workvisa" },
    ],
  },
  {
    name: "Dubai Business",
    subcourses: [
      { name: "Main Zone", path: "/mainzone" },
      { name: "Free Zone", path: "/freezone" },
    ],
  },
 
  {
    name: "IELTS",
    subcourses: [{ name: "IELTS", path: "/ielts" }],
  },
  {
    name: "Passport",
    subcourses: [{ name: "Passport Details", path: "/passport" }],
  },
];

const Inter = () => {
  return (
    <div className="icourse-container" style={{left : "50rem"}}>
      <div className="igrid">
        {courses.map((course, index) => (
          <div key={index} className="icard-container">
            <Link to={course.path || "#"} className="icard-link">
              <div className="icard">
                <span>{course.name}</span>
              </div>
            </Link>

            {course.subcourses && (
              <div className="isubcourse-grid">
                {course.subcourses.map((sub, subIndex) => (
                  <Link to={sub.path} key={subIndex} className="isubcourse-card">
                    <span>{sub.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inter;
