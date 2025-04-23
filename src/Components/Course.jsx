import React from "react"; 
import { Link } from "react-router-dom";
import "../Components/Course.css";
import "../Layouts/Navbar.css";

const courses = [
  {
    name: "Mechanical CAD",
    subcourses: [
      { name: "AutoCAD", path: "/autocad" },
      { name: "CATIA V5", path: "/catia" },
      { name: "Solid Work", path: "/solidworks" },
      { name: "creo", path: "/creo" },
      { name: "NX12", path: "/nx12" },
    ],
  },
  {
    name: "Automotive Domain Courses",
    subcourses: [
      { name: "Plastic Trim", path: "/automotive1" },
      { name: "BIW Fixture Design", path: "/automotive2" },
      { name: "Die Design", path: "/automotive3" },
    ],
  },
  {
    name: "CIVIL CAD",
    subcourses: [
      { name: "AutoCAD", path: "/civil-autocad" },
      { name: "Staad Pro", path: "/staad-pro" },
      { name: "Etabs", path: "/etabs" },
      { name: "MX Road", path: "/mx-road" },
      { name: "Civil 3D", path: "/civil-3d" },
      { name: "Revit Str", path: "/revit-str" },
    ],
  },
  {
    name: "IT Courses",
    subcourses: [
      { name: "C & C++ Programming", path: "/cpp" },
      { name: "Java Core & Advance", path: "/java" },
      { name: "Python", path: "/python" },
      { name: "HTML & CSS", path: "/frontend" },
      { name: "Internship", path: "/internship" },
    ],
  },
  {
    name: "Diploma In Accounting",
    subcourses: [
      { name: "Basic Computer", path: "/msofc" },
      { name: "Tally + GST", path: "/tally" },
      { name: "Advanced Excel", path: "/adexcel" },
    ],
  },
  {
    name: "Diploma in Graphic Designing",
    subcourses: [
      { name: "Photoshop", path: "/photoshop" },
      { name: "CorelDRAW", path: "/corel" },
      { name: "ILLUSTRATOR", path: "/illustrator" },
      { name: "Adobe Premium Pro", path: "/adobe" },
    ],
  },
  {
    name: "Master Courses",
    subcourses: [
      { name: "Master In Business Analytics", path: "/banalytics" },
      { name: "Master In Data Science", path: "/datascience" },
      { name: "Master In Digital Marketing", path: "/dm" },
      { name: "Master In Big Data Analytics", path: "/da" },
      { name: "Master In Video Editing", path: "/video" },
    ],
  },
];

const Course = () => {
  return (
    <div className="course-container">
      <div className="grid">
        {courses.map((course, index) => (
          <div key={index} className="card-container">
            <Link to={course.path || "#"} className="card-link">
              <div className="card">
                <span>{course.name}</span>
              </div>
            </Link>

            {course.subcourses && (
              <div className="subcourse-grid">
                {course.subcourses.map((sub, subIndex) => (
                  <Link to={sub.path} key={subIndex} className="subcourse-card">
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

export default Course;
