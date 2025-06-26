import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../App.css";
import "./Navbar.css";
import Logo from "../assets/logo.png";
import Products from "../Components/Product";
import Outlettype from "../Components/Outlettype";
import Resource from "../Components/Resourse";
import AssociateDrop from "../Components/AssociateDrop";

const NavPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation(); // ⬅️ for route change detection

  // Close navbar on outside click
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

  // Close mobile dropdown on route change (also for desktop)
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleMenuClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="navbar navbar-toggler" style={{ maxWidth: "100%" }} ref={navRef}>
        <div className="container" style={{ flexWrap: "nowrap" }}>
          <div
            className="logo-text-wrapper"
            onClick={() => {
              navigate("/");
              handleMenuClick();
            }}
          >
            <img src={Logo} alt="logo" className="img-fluid-logo logo" />
          </div>

          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            <li>
              <Link to="/" onClick={handleMenuClick}>Home</Link>
            </li>

            <li className="nav-item">
              <div className="nav-link-wrapper">
                <span className="courses">Products</span>
                <div className="course-dropdown">
                  <Products onLinkClick={handleMenuClick} />
                </div>
              </div>
            </li>

            <li className="nav-item">
              <div className="nav-link-wrapper">
                <span className="courses">Outlet Type</span>
                <div className="course-dropdown">
                  <Outlettype onLinkClick={handleMenuClick} />
                </div>
              </div>
            </li>

            <li>
              <Link to="/pricing" onClick={handleMenuClick}>Pricing</Link>
            </li>

            <li className="nav-item">
              <div className="nav-link-wrapper">
                <span className="courses">Associate</span>
                <div className="course-dropdown">
                  <AssociateDrop onLinkClick={handleMenuClick} />
                </div>
              </div>
            </li>

            <li>
              <Link to="/ubsbill" onClick={handleMenuClick}>Cart</Link>
            </li>

            <li className="nav-item">
              <div className="nav-link-wrapper">
                <span className="courses">Resources</span>
                <div className="course-dropdown">
                  <Resource onLinkClick={handleMenuClick} />
                </div>
              </div>
            </li>
          </ul>

          {/* Hamburger menu */}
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
