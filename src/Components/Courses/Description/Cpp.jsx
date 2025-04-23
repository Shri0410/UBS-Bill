import React from "react";
import { useNavigate } from "react-router-dom";
import CCppPdf from "../../../assets/Syllabus/cpp.pdf"; // Adjust the path if necessary
import "./Description.css";

export default function Cpp() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "C & C++ Programming",
        pdfFile: CCppPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">C & C++ Programming</h1>
        <div className="desc-content">
          <p className="desc-text left">
            C and C++ are foundational programming languages that are widely
            used in system software, embedded systems, and application
            development. This course provides a deep  dive into both C and C++
            programming languages, covering fundamental to advanced topics with
            hands-on exercises and practical implementation.
            <h2>Environment</h2>
            <ul>
              <li>Turbo C</li>
              <li>Visual Studio 2021</li>
            </ul>
            <h2>C Programming Modules</h2>
            <ul>
              <li>Introduction to Programming and C Language</li>
              <li>Types of Programming Languages</li>
              <li>Working with IDEs</li>
              <li>Language Elements and Operators</li>
              <li>Control Statements (if, switch)</li>
              <li>Looping Structures</li>
              <li>Character Handling</li>
              <li>Arrays and Multidimensional Arrays</li>
              <li>String Handling</li>
              <li>User-defined Functions and Storage Classes</li>
              <li>Pointers and Pointer vs. Array Notation</li>
              <li>Structures, Unions, Typedef, Enumeration</li>
              <li>Preprocessor Commands</li>
              <li>File Handling, Binary Files, Random Access</li>
              <li>Command Line Arguments</li>
              <li>Dynamic Memory Allocation</li>
              <li>Linked List</li>
            </ul>
            <h2>C++ Programming Modules</h2>
            <ul>
              <li>Introduction and First Program</li>
              <li>Differences Between C and C++</li>
              <li>Variable Declaration and Function Overloading</li>
              <li>Optional Parameters, Reference Variables</li>
              <li>Operator Overloading</li>
              <li>Console Input/Output and Constant Pointers</li>
              <li>Dynamic Memory Allocation</li>
            </ul>
            <h2>Object-Oriented Programming (OOPs) Concepts</h2>
            <ul>
              <li>Principles of OOPs</li>
              <li>Classes and Objects, Constructors & Destructors</li>
              <li>this Pointer, Static Members</li>
              <li>Friend Classes and Functions</li>
              <li>Namespaces</li>
            </ul>
            <h2>Inheritance & Polymorphism</h2>
            <ul>
              <li>Types and Benefits of Inheritance</li>
              <li>Access Specifiers, Function Overriding</li>
              <li>Virtual Functions, Destructor Overriding</li>
              <li>Pure Virtual Functions, Virtual Base Classes</li>
              <li>Downcasting & Upcasting</li>
            </ul>
            <h2>File I/O Streams</h2>
            <ul>
              <li>C++ Class Hierarchy</li>
              <li>File Streams: Text and Binary</li>
              <li>Error Handling in File Operations</li>
              <li>
                Operator Overloading for I/O ({"<<"}, {">>"})
              </li>
            </ul>
            <h2>Exception Handling</h2>
            <ul>
              <li>Try-Catch Blocks and Throw Statements</li>
              <li>Pre-defined and Custom Exceptions</li>
              <li>Stack Unwinding</li>
            </ul>
            <h2>Templates</h2>
            <ul>
              <li>Function Templates</li>
              <li>Class Templates</li>
            </ul>
            <p>
              This course is designed for beginners and intermediate-level
              programmers who want to master the fundamentals of C and C++ and
              build a solid foundation for future programming and software
              development careers.
            </p>
            <p>
              <strong>CAREERHUB TECHNOLOGY</strong> provides expert-led training
              and hands-on practice to help students and professionals gain
              confidence in real-world programming using C & C++.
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
