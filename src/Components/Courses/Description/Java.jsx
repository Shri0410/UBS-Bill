import React from "react";
import { useNavigate } from "react-router-dom";
import AdvJavaPdf from "../../../assets/Syllabus/Java.pdf"; // Update if needed
import "./Description.css";

export default function AdvanceJava() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Advanced Java",
        pdfFile: AdvJavaPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Advanced Java</h1>
        <div className="desc-content">
          <p className="desc-text left">
            This course covers in-depth concepts of Advanced Java development including Servlet, JSP, JDBC, XML processing, multi-threading, and web application security using Spring and Hibernate frameworks.

            <h2>Environment</h2>
            <ul>
              <li>Java JDK 8</li>
              <li>Eclipse IDE</li>
              <li>Tomcat Server</li>
              <li>Spring</li>
              <li>Hibernate</li>
            </ul>

            <h2>XML and CGI</h2>
            <ul>
              <li>XML Basics, DOM and StAX Parsing</li>
              <li>Programming XML with Java</li>
              <li>Introduction to CGI, Environment Variables, CGI Limitations</li>
            </ul>

            <h2>Java Servlets</h2>
            <ul>
              <li>Servlet Fundamentals and API</li>
              <li>Web Container and Servlet Lifecycle</li>
              <li>GET/POST, Form Processing, Name-Value Pairs</li>
              <li>web.xml Configuration, URL Mapping</li>
              <li>Sessions, Cookies, Application Scope</li>
            </ul>

            <h2>JavaServer Pages (JSP)</h2>
            <ul>
              <li>JSP Architecture and Implicit Objects</li>
              <li>JSP Directive & Action Tags</li>
              <li>Scriptlets, Expressions, Declarations</li>
              <li>JavaBeans in JSP</li>
              <li>Custom Tags and JSP 2.0 Tag Files</li>
            </ul>

            <h2>JSP EL & JSTL</h2>
            <ul>
              <li>JSP Expression Language (EL)</li>
              <li>JSTL: Core Tags, Conditional, Iteration</li>
            </ul>

            <h2>Filters & Web Security</h2>
            <ul>
              <li>Filter Lifecycle and Chaining</li>
              <li>Authentication Methods (Basic, Digest, Form)</li>
              <li>Security Constraints and Authorization</li>
            </ul>

            <h2>Java Fundamentals (Core Concepts Recap)</h2>
            <ul>
              <li>OOP Principles, Inheritance, Interfaces</li>
              <li>Packages, Exception Handling</li>
              <li>Array & Strings, StringBuffer</li>
              <li>Multithreading, Synchronization</li>
              <li>Garbage Collection, this and super</li>
              <li>Cloning, Static, Native Methods</li>
            </ul>

            <h2>Java Utilities & Collections</h2>
            <ul>
              <li>Utility Classes (Scanner, Regex)</li>
              <li>Collections: List, Set, Map, Hashing</li>
              <li>ArrayList, Vector, LinkedList</li>
            </ul>

            <h2>File I/O & Serialization</h2>
            <ul>
              <li>Java IO and NIO APIs</li>
              <li>File Streams, Channels, Buffering</li>
              <li>Serialization and Deserialization</li>
            </ul>

            <h2>GUI Programming (AWT & Swing)</h2>
            <ul>
              <li>Components, Containers, Layout Managers</li>
              <li>Menus, Swing Enhancements</li>
            </ul>

            <h2>Event Handling</h2>
            <ul>
              <li>Event Classes and Listeners</li>
              <li>Delegation Event Model</li>
              <li>Adapter Classes</li>
            </ul>

            <h2>Database Programming with JDBC</h2>
            <ul>
              <li>JDBC Architecture and Drivers</li>
              <li>CRUD Operations</li>
              <li>JDBC with Non-Conventional Databases</li>
            </ul>

            <p>
              This course is ideal for students and professionals aiming to master enterprise-level web application development using Java. With live projects and practical sessions, <strong>CAREERHUB TECHNOLOGY</strong> ensures a strong grasp of Java technologies used in the industry today.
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
