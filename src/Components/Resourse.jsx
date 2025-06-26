import React from "react";
import { Link } from "react-router-dom";
import "../Components/Product.css";
import "../Layouts/Navbar.css";

const courses = [
  { name: "About US", path: "/aboutus", external: false },
  { name: "Contact Us", path: "/contact", external: false },
  { name: "Career", path: "/career", external: false },
  { name: "Login", path: "https://billing.ubsbill.com/login", external: true }
];

const Resource = ({ onLinkClick }) => {
  return (
    <div className="course-container">
      <div className="grid">
        {courses.map((course, index) => (
          <div key={index} className="card-container">
            {course.external ? (
              <a
                href={course.path}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link"
                onClick={onLinkClick}
              >
                <div className="card">
                  <span>{course.name}</span>
                </div>
              </a>
            ) : (
              <Link
                to={course.path}
                className="card-link"
                onClick={onLinkClick}
              >
                <div className="card">
                  <span>{course.name}</span>
                </div>
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resource;
