import React from "react";
import { useNavigate } from "react-router-dom";
import PythonPdf from "../../../assets/Syllabus/python.pdf";
import "./Description.css";

export default function Python() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Python Programming",
        pdfFile: PythonPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Python Programming</h1>
        <div className="header-underline"></div>
        <div className="desc-content">
          <p className="desc-text left">
            Python is a powerful and versatile programming language widely used in
            web development, data science, automation, artificial intelligence, and more.
            This course is designed to help students grasp both foundational and advanced
            Python concepts with hands-on projects and real-world applications.
         

          <h2>Introduction to Python</h2>
          <ul>
            <li>Installing Python and setting up the development environment</li>
            <li>Writing and running your first Python program</li>
            <li>Variables, data types, and basic input/output</li>
            <li>Overview of Python and its features</li>
          </ul>

          <h2>Functions and Modules</h2>
          <ul>
            <li>Defining functions and parameters</li>
            <li>Scope and lifetime of variables</li>
            <li>Importing and using Python modules</li>
            <li>Built-in functions and libraries</li>
          </ul>

          <h2>Error Handling</h2>
          <ul>
            <li>Understanding exceptions</li>
            <li>Using try, except, and finally</li>
            <li>Raising custom exceptions</li>
            <li>Best practices for error handling</li>
          </ul>

          <h2>Introduction to Python Libraries</h2>
          <ul>
            <li>Overview of NumPy, Pandas, and Matplotlib</li>
            <li>Basic data manipulation and visualization</li>
          </ul>

          <h2>Control Structures</h2>
          <ul>
            <li>Conditional statements (if, elif, else)</li>
            <li>Loops (for and while)</li>
            <li>Logical operators</li>
          </ul>

          <h2>Data Structures</h2>
          <ul>
            <li>Lists, tuples, and dictionaries</li>
            <li>Indexing and slicing</li>
            <li>List comprehensions</li>
            <li>Iterating through data structures</li>
          </ul>

          <h2>Object-Oriented Programming (OOP)</h2>
          <ul>
            <li>Introduction to OOP concepts</li>
            <li>Classes and objects</li>
            <li>Abstraction and encapsulation</li>
            <li>Inheritance and polymorphism</li>
            <li>Types of inheritance</li>
          </ul>

          <h2>Project</h2>
          <ul>
            <li>Understanding a real-world business problem</li>
            <li>Defining project constraints</li>
            <li>Solving the problem using Python</li>
            <li>Deploying the solution using Streamlit</li>
            <li>Creating and using custom classes</li>
          </ul>

          <p>
            <strong>CAREER HUB TECHNOLOGY</strong> offers hands-on training to help you
            build real-world Python applications and prepare for a successful career in software development or data science.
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