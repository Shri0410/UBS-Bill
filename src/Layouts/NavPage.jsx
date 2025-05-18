import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import "./Navbar.css";
import Logo from "../assets/logo.png";
import Products from "../Components/Product";
import Outlettype from "../Components/Outlettype";
import Resource from "../Components/Resourse";
import AssociateDrop from "../Components/AssociateDrop";
import { CgChevronDown } from "react-icons/cg";

const NavPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  // Close navbar on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMenuClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className="navbar navbar-toggler"
        style={{ maxWidth: "100vw" }}
        ref={navRef}
      >
        <div className="container" style={{ margin: "0", flexWrap: "nowrap" }}>
          <div
            className="logo-text-wrapper"
            onClick={() => {
              window.location.reload();
              handleMenuClick();
            }}
          >
            <img src={Logo} alt="logo" className="img-fluid-logo logo" />
          </div>

          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            <li>
              <Link to="/" onClick={handleMenuClick}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <span className="courses">
                Products {/*  <CgChevronDown style={{ color: "black" }} /> */}
              </span>
              <div className="course-dropdown active" onClick={handleMenuClick}>
                <Products />
              </div>
            </li>

            <li className="nav-item">
              <span className="courses">
                Outlet Type{/*  <CgChevronDown style={{ color: "black" }} /> */}
              </span>
              <div className="course-dropdown active" onClick={handleMenuClick}>
                <Outlettype />
              </div>
            </li>

            <li>
              <Link to="/pricing" onClick={handleMenuClick}>
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <span className="courses">
                Associate {/*  <CgChevronDown style={{ color: "black" }} /> */}
              </span>
              <div className="course-dropdown active" onClick={handleMenuClick}>
                <AssociateDrop />
              </div>
            </li>

            <li>
              <Link to="/ubsbill" onClick={handleMenuClick}>
                Cart
              </Link>
            </li>

            <li className="nav-item">
              <span className="courses">
                Resources {/*  <CgChevronDown style={{ color: "black" }} /> */}
              </span>
              <div className="course-dropdown active" onClick={handleMenuClick}>
                <Resource />
              </div>
            </li>
          </ul>

          {/* Hamburger Menu */}
          <div className="vertical-dots" onClick={() => setIsOpen(!isOpen)}>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavPage;
