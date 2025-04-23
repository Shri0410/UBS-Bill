import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Course from "../Components/Course";
import "../App.css";
import "./Navbar.css";
import Logo from "../assets/logo.png";
import Inter from "../Components/Inter";

const NavPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  // eslint-disable-next-line no-empty-pattern
  const [] = useState(false);

  return (
    <>
      <nav className="navbar" style={{ maxWidth: "100vw" }}>
        <div className="container" style={{ margin: "0", flexWrap: "nowrap" }}>
          {/* Menu Items */}

          <div className="logo-text-wrapper" onClick={() => window.location.reload()}>
            <img
              src={Logo}
              alt="logo"
              className="img-fluid-logo logo"
              // onClick={() => window.location.reload()}
            />{" "}
            <span className="logo-txt" >CAREER HUB TECHNOLOGY </span>
          </div>

          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li className="nav-item">
              <span className="courses">Courses</span>

              {/* {showCourses && ( */}
              <div className="course-dropdown active">
                <Course />
              </div>
              {/* )} */}
            </li>
            <li>
              <Link to="/Aboutus">About Us</Link>
            </li>
            <li className="nav-item">
              <span className="courses">International</span>

              {/* {showCourses && ( */}
              <div className="course-dropdown active">
                <Inter />
              </div>
              {/* )} */}
            </li>
            <li>
              <Link to="/abhyasika">Study Point</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

          {/* Hamburger Menu */}
          <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
            <div className={isOpen ? "bar open" : "bar"}></div>
            <div className={isOpen ? "bar open" : "bar"}></div>
            <div className={isOpen ? "bar open" : "bar"}></div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavPage;
