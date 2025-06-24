import React from "react"; 
import { Link } from "react-router-dom";
import "../Components/Product.css";
import "../Layouts/Navbar.css";
// import { motion } from "framer-motion";

const courses = [
  {
    name: "Restaurant POS",
    path: "/restpos",
  },
  {
    name: "Retail POS",
    path: "/retailpos",
  },
  {
    name: "LMS Software",
    path: "/lms",
  }
];

const Products = () => {
  return (

    <div className="course-container">
      <div className="grid">
        {courses.map((course, index) => (
          <div key={index} className="card-container">
            <Link to={course.path} className="card-link">
              <div className="card">
                <span>{course.name}</span>
              </div>
            </Link>
          </div>
        ))}
      </div></div>
  );
};

export default Products;
