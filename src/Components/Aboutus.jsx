import React from "react";
import "./Aboutus.css";
import founder from "../assets/founder2.jpg";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { CgMail } from "react-icons/cg";

const Aboutus = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <h1 className="hero-title">Who We Are</h1>
          <div className="hero-content">
            <p className="hero-text">
              We Are a Central Government Training Institute. Our main focus
              with CAD CAM CAE,German Language & information technology
              training, in addition to it training programmers are conducted in
              various other fields. It has been founded in 2000 with the mission
              of becoming internationally renowned Company. "You dream it, we
              make it"
              <br />
              <br />
              Welcome to CAREER HUB TECHNOLOGY , your premier source for CAD CAM
              software training & German Language Training At CAREER HUB
              TECHNOLOGY , we take great pride in our innovative training
              methodology, which sets us apart as a prominent institute in the
              fields of Computer-Aided Design (CAD) and Computer-Aided
              Manufacturing (CAM). <br />
              <br /> Our commitment to excellence and dedication to equipping
              our students with cutting-edge skills has made us the institution
              of choice for aspiring engineers and designers all over the globe
              Hands-On Learning Experience: At CAREER HUB TECHNOLOGY , we
              believe strongly in the effectiveness of hands-on learning.
              <br />
              <br /> Our training methodology focuses on providing students with
              practical, real-world initiatives that inspire and challenge them
              to excel. As soon as you enter our classrooms, you will be
              immersed in a dynamic learning environment where theory meets
              practice, allowing you to effectively implement your knowledge.
              <br />
              <br />
              Job Placement Assistance: CAREER HUB TECHNOLOGY commitment to
              its students extends beyond training to include assistance with
              job placement. We take great pride in our comprehensive job
              placement assistance initiative, which enables students to obtain
              rewarding careers in their selected fields. Our placement cell
              works tirelessly to connect students with potential employers,
              conduct trial interviews, and provide valuable career guidance.
              Join CAREER HUB TECHNOLOGY and realise your full potential as a
              CAD CAM expert. <br />
              <br />
              Experience our exceptional training methodology and embark on a
              path towards a successful and fulfilling career in the world of
              design and manufacturing. Let your talents and creativity develop
              with us!
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="section-header">
          <h2>Our Core Values</h2>
          <div className="header-underline"></div>
        </div>
        <div className="values-grid">
          <div className="value-card blue-card">
            <div className="value-icon">✦</div>
            <h3>Our Values</h3>
            <ul>
              <li>Integrity</li>
              <li>Commitment</li>
              <li>Customer Focus</li>
              <li>Results</li>
              <li>Teamwork</li>
            </ul>
          </div>
          <div className="value-card orange-card">
            <div className="value-icon">✦</div>
            <h3>Our Vision</h3>
            <p>Being Impactful, by creating opportunities across the globe.</p>
          </div>
          <div className="value-card blue-card">
            <div className="value-icon">✦</div>
            <h3>Our Mission</h3>
            <p>
              Empowerment of Every Individual & Organization across the globe to
              achieve more.
            </p>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="work-process">
        <div className="section-header">
          <h2>How We Work</h2>
          <div className="header-underline"></div>
        </div>
        <div className="process-container">
          <div className="process-card">
            <div className="process-icon orange-bg">
              <span>✓</span>
            </div>
            <p>
              A broad network of facilitators, consultants and partner firms
            </p>
          </div>
          <div className="process-card">
            <div className="process-icon blue-bg">
              <span>✓</span>
            </div>
            <p>
              Customized training in content & delivery for unique requirements
            </p>
          </div>
          <div className="process-card">
            <div className="process-icon orange-bg">
              <span>✓</span>
            </div>
            <p>
              Blended training solutions with traditional classroom training
            </p>
          </div>
          <div className="process-card">
            <div className="process-icon blue-bg">
              <span>✓</span>
            </div>
            <p>National and Global Delivery Resources</p>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="training-section">
        <div className="section-header">
          <h2>Our Training Programs</h2>
          <div className="header-underline"></div>
        </div>
        <div className="training-grid">
          <div className="training-card">
            <h3 className="orange-text">In House Training</h3>
            <p>
              In-house training at our premises represents an excellent option
              for both large and small companies.
            </p>
            <div className="training-features">
              <h4 className="blue-text">Key Features:</h4>
              <ul>
                <li>Basic Foundation & Advanced Level</li>
                <li>Profile Improvement Program (PIP)</li>
                <li>Geometric Dimensioning & Tolerances</li>
                <li>BIW Fixture & Plastic Product Design</li>
                <li>Automotive Interior Trims & Seatings</li>
                <li>FEA Analysis</li>
              </ul>
            </div>
          </div>
          <div className="training-card">
            <h3 className="orange-text">Corporate Training</h3>
            <p>
              Our corporate training goes beyond basic onboarding to provide
              strategic learning solutions.
            </p>
            <div className="training-features">
              <h4 className="blue-text">Our Approach:</h4>
              <ul>
                <li>State-of-the-art design and facilitation</li>
                <li>Practical learning by doing</li>
                <li>Customized industry case studies</li>
                <li>Real organizational issues focus</li>
                <li>Immediately applicable action plans</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="benefits-section">
        <div className="section-header">
          <h2>Why Choose Us?</h2>
          <div className="header-underline"></div>
        </div>
        <div className="benefits-container">
          <div className="benefit-card">
            <div className="benefit-icon orange-bg">1</div>
            <p>Boosts productivity and performance.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon blue-bg">2</div>
            <p>Provides measurable Return on Training Investments</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon orange-bg">3</div>
            <p>Assesses competencies against job requirements</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon blue-bg">4</div>
            <p>Reduces attrition through awareness programs</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2>Our Services</h2>
          <div className="header-underline"></div>
        </div>
        <div className="services-grid">
          <div className="service-card orange-border">
            <h3 className="blue-text">CAD Software & FEA Training</h3>
          </div>
          <div className="service-card blue-border">
            <h3 className="orange-text">Corporate & College Training</h3>
          </div>
          <div className="service-card orange-border">
            <h3 className="blue-text">Design Project Outsourcing</h3>
          </div>
          <div className="service-card blue-border">
            <h3 className="orange-text">Staff Solutions</h3>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="founder-section">
        <div className="founder-container">
          <div className="founder-image">
            <img src={founder} alt="Founder Kailash Gadhe" />
          </div>
          <div className="founder-content" style={{ textAlign: "left" }}>
            <h2 className="orange-text">Founder</h2>
            <div className="founder-details">
              <p>
                <strong>Kailash Ravsaheb Gadhe</strong> is a Master's qualified
                Mechanical Engineer in Autonomous Vehicle Engineering from the
                prestigious University of Naples Federico II, Italy.
              </p>
              <p>
                With international exposure in Dubai, Oman, and Georgia, he has
                been involved in pioneering automotive and autonomous vehicle
                technologies.
              </p>
              <p>
                His technical background from D.Y. Patil College, Pune, and
                practical experience in mechanical systems makes him a
                multi-faceted engineer by profession.
              </p>
              <p>
                Besides his engineering profession, he is also a German Language
                Trainer, empowering students and professionals with language
                skills for international career prospects.
              </p>
              <p>
                Being an innovative, technology-oriented, and education-focused
                individual, he offers international thinking and technical
                expertise to each project that he takes up.
              </p>
              <div
                className="social-icons"
                style={{ justifyContent: "center" }}
              >
                <a
                  href="https://www.linkedin.com/in/erkailasgade"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="blue-text" />
                </a>
                <a
                  href="https://www.instagram.com/kailasgadhe95/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="orange-text" />
                </a>
                <a
                  href="https://www.facebook.com/share/14g8cXCj3f/"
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
                  href="https://www.youtube.com/channel/UCUYSf3qQJE-KLNVw_4g7uDQ"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaYoutube className="blue-text" />
                </a>
                {/* <a
                  href="https://twitter.com/MyCompany404"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CgMail className="orange-text" />
                </a> */}
              </div>
            </div>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/company/career-hub-technology"
                className="blue-text"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://twitter.com/MyCompany404"
                className="orange-text"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://www.facebook.com/careerhubtech"
                className="blue-text"
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a
                href="https://www.instagram.com/careerhubtech"
                className="orange-text"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
