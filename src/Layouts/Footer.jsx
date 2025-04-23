import React from "react";
import "./Footer.css";
import {
  FaBookOpen,
  FaFacebook,
  FaHome,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { CgMail } from "react-icons/cg";
import {
  FaLocationDot,
} from "react-icons/fa6";

const Footer = () => {
  const mail = () => {
    window.location.href = "mailto:careerhubtechnology@gmail.com";
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-icon">
            <FaBookOpen className="orange-text" />
          </div>
          <h2 className="blue-text">Career Hub Technology</h2>
          <p>
            We’re emerging leaders in developing technical talent, with a focus
            on teaching.
          </p>

          {/* <div className="footer-icon">
            <FaLocationDot className="orange-text" />
          </div>
          <p>
            Sr No 133/1, Near Gurudwara, Akurdi station Pune, Maharashtra 411035{" "}
            <br />
            Contact no +918888214460
          </p> */}
          <div className="footer-icon">
            <FaLocationDot className="orange-text" />
          </div>
          <p>
            Thermax Chowk, near HDFC BANK, PCMC, Pune, Maharashtra 411019
            <br />
            Contact No:-9764366343
            <br />
            Email:info@careerhubtechnology.com
          </p>
        </div>

        <div className="footer-section">
          <div className="footer-icon">
            <FaHome className="orange-text" />
          </div>
          <h2 className="blue-text">Address</h2>
          <p>
            Sr No 133/1, Near Gurudwara, Akurdi station Pune, Maharashtra 411035
            <br/>
            Contact no +918888214460
            <br />
            Email:info@careerhubtechnology.com
          </p>
          <div className="footer-icon">
            <FaLocationDot className="orange-text" />
          </div>
          <p>
            Near DY Patil College Sant Tukaram Nagar, Pimpri Colony, PCMC,
            Maharashtra 411018
            <br />
            Contact No +918805054460
            <br />
            Email:info@careerhubtechnology.com
          </p>
        </div>

        <div className="footer-section">
          <div className="footer-icon">
            <span className="orange-text">✦</span>
          </div>
          <h2 className="blue-text">Quick Links</h2>
          <ul>
            <li>
              <Link to="/" className="footer-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/Aboutus" className="footer-link">
                About Us
              </Link>
            </li>
            <li>
              <Link to="#" className="footer-link">
                International
              </Link>
            </li>
            <li>
              <Link to="#" className="footer-link">
                Study Point
              </Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/career" className="footer-link">
                Career
              </Link>
            </li>
          </ul>
          <div className="footer-icon">
            <FaLocationDot className="orange-text" />
          </div>
          <p>
          UAE Sharaf DG metro station - OFFICE NO 103 Exit 03 - BUR DUBAI - Al
          Souq Al Kabeer - Dubai - UAE
            <br />
            Contact:-+971559364637
            <br />
            Email:hr@careerhubtechnology.com
          </p>
        </div>

        <div className="footer-section">
          <div className="footer-icon">
            <span className="orange-text">✦</span>
          </div>
          <h2 className="blue-text">Connect With Us</h2>

          <br />

          <p>
            <a href="tel:+918888214460" className="orange-text">
              Office No: +91 8888214460 <br />
              DUBAI NO: +97 1589155481
            </a>
          </p>
          <br />
          <br />
          <br />

          <div className="social-icons">
            <a
              href="https://www.instagram.com/careerhubtech_official?igsh=dHkzcXltcGsxMm0y"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="orange-text" />
            </a>
            <a
              href="https://www.facebook.com/careerhubtech"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook className="blue-text" />
            </a>
            <a
              href="https://wa.me/918888214460"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="orange-text" />
            </a>
            <a
              href="https://www.linkedin.com/company/career-hub-technology"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="blue-text" />
            </a>
            <a onClick={mail} target="_blank" rel="noopener noreferrer">
              <CgMail className="orange-text" />
            </a>
            <a
              href="https://www.youtube.com/channel/UCUYSf3qQJE-KLNVw_4g7uDQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="blue-text" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
  <p  style={{ letterSpacing: "2px" }}>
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
