import React from "react";
import "./Footer.css";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { CgMail, CgPhone } from "react-icons/cg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Head Office Info */}
        <div className="footer-section">
          <div className="footer-icon" onClick={() => window.location.reload()} style={{ color: "#fff" }}>
            UBS<span style={{ fontSize: "22px" }}>Bill</span>
          </div>
          <p>
            Complete Billing & Invoicing Management System — Billing, POS, LMS, CRM & Inventory.
          </p>
          <p>CIN U62099PN2024PTC227004</p>
          <h2 className="blue-text">Head Office</h2>
          <p>
            Shree Ganesh Building, First floor No-102, Gurudwara Chowk, Akurdi,
            Pune Maharashtra-411033.
          </p>
          <h2>Sales Office</h2>
          <p>27 41st St - Sharaf DG Metro Station, BUR, Dubai, UAE</p>
        </div>

        {/* Outlet Types */}
        <div className="footer-section">
          <h2 className="blue-text">Outlet Types</h2>
          <ul>
            {[
              ["qsr", "QSR"],
              ["cloudkitchen", "Cloud Kitchen"],
              ["fc", "Food Court"],
              ["foodchain", "Food Chain"],
              ["fow", "Food on Wheels"],
              ["i&d", "Icecreams & Deserts"],
              ["juicery", "Juicery"],
              ["bakery", "Bakery"],
              ["rest", "Restaurant"],
              ["cafe", "Cafe"],
              ["hotel", "Hotel"],
            ].map(([path, label]) => (
              <li key={path}>
                <Link to={`/${path}`} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-section">
          <h2 className="blue-text">Legal</h2>
          <ul>
            {[
              ["mission", "Mission"],
              ["vision", "Vision"],
              ["privacy", "Privacy Policy"],
              ["terms", "Terms & Conditions"],
              ["return", "Return Policy"],
              ["", "Landing Page"],
              ["", "Admin Panel"],
            ].map(([path, label]) => (
              <li key={label}>
                <Link to={`/${path}`} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h2 className="blue-text">Quick Links</h2>
          <ul>
            {[
              ["", "Home"],
              ["Aboutus", "About Us"],
              ["sales", "Individual Sales"],
              ["b2bpartner", "B2B Partner"],
              ["pricing", "Pricing"],
              ["contact", "Contact"],
              ["career", "Career"],
            ].map(([path, label]) => (
              <li key={label}>
                <Link to={`/${path}`} className="footer-link">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://sg2plzcpnl508788.prod.sin2.secureserver.net:2096/"
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Webmail
              </a>
            </li>
          </ul>
        </div>

        {/* Connect With Us */}
        <div className="footer-section">
          <h2 className="blue-text">Connect With Us</h2>
          <ul>
          <li className="blue-text">
            <a href="tel:9112113322" className="blue-text" style={{ textDecoration: "none" }}>
              <CgPhone style={{ fontSize: "20px" }} /> +91 911 211 3322
            </a>
          </li>
            <br />
           <li className="blue-text">
            <a href="mailto:info@ubsbill.com" className="blue-text" style={{ textDecoration: "none" }}>
              <CgMail style={{ fontSize: "20px" }} /> info@ubsbill.com
            </a>
          </li>
          </ul>
        {/* Social Media Icons */}
        <div className="footer-section social-icons-section">
          <h2 className="blue-text">Follow Us</h2>
          <div className="social-icons">
            <a
              href="https://www.linkedin.com/company/ubs-bill/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="blue-text" />
            </a>
            <a
              href="https://www.instagram.com/ubs_bill/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="blue-text" />
            </a>
            <a
              href="https://www.facebook.com/ubsbill/about/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook className="blue-text" />
            </a>
            <a
              href="https://www.youtube.com/watch?v=ewyIL8WgsC8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube className="blue-text" />
            </a>
          </div>
        </div>
      </div>
        </div>



      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p style={{ letterSpacing: "2px" }}>
          Design and Developed By{" "}
          <a
            href="https://www.syntiaro.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", textDecoration: "none" }}
          >
            SYNTIARO
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
