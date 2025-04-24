import React, { useState } from "react";
import "../App.css";
import Button from "react-bootstrap/Button";
import Nojob from "../assets/no-job.jpg";
import { FaArrowRight } from "react-icons/fa6";
import { AiOutlineClose } from "react-icons/ai";

const Career = () => {
  const [model, setModel] = useState(false);

  const toggleModel = () => {
    setModel(!model);
  };




  return (
    <>
    
      <section className="container mt-5 mb-2 why mar-top">
        <div className="row">
          <div className="col-lg-9 col-md-12 order-md-1 order-2 align-center p-4">
            <p className="fs-1 text-muted text-left">
              Join Our Team: Build a Future with Us
            </p>
            <p className="lh-base text-muted text-justify">
              we’re not just building innovative solutions—we’re building a
              community of passionate, talented individuals who thrive on
              challenges and love making a difference.
              <h4 className="pt-4 pb-2">Why Join Us?</h4>
              <ul style={{justifyItems : "flex-start"}}>
                <li>
                  Real-World Projects : Work on live projects for real clients,
                  gaining valuable practical knowledge.
                </li>
                <li>
                  Mentorship : Learn from experienced developers and designers
                  dedicated to helping you succeed.
                </li>
                <li>
                  Skill Development : Enhance your skills with cutting-edge
                  technologies.
                </li>
                <li>
                  Networking : Build connections with professionals and
                  like-minded peers in the tech field.
                </li>
                <li>
                  Career Opportunities : Top-performing interns may be offered
                  full-time positions upon program completion.
                </li>
              </ul>
            </p>
            <Button variant="primary" onClick={toggleModel}>
              See Current Opportunities{" "}
              <span>
                <FaArrowRight />
              </span>
            </Button>
          </div>
          {model && (
            <div className="model">
              <div className="overlay"></div>
              <div className="model-content">
                <h1 className="model-title">Open Position</h1>
                <div className="text-center">
                  <img
                    src={Nojob}
                    height={350}
                    alt="nojob"
                    className="img-why pt-2 mb-img"
                  />
                </div>
                <button
                  className="btn"
                  onClick={toggleModel}
                  style={{
                    position:"absolute",
                    top:"0",
                    right: "0",
                    background: "transparent",
                    border: "none",
                  }}
                >
                  <AiOutlineClose size={30}/>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Career;

const styles = {
  overlay: {
    zIndex: 1040,
    width: "100%",
    height: "100%",
    backgroundColor: "black",
    position: "fixed",
    top: 0,
    left: 0,
    opacity: 0.6,
  },
  just: {
    justifyItems: "center",
  },
  modelContent: {
    width: "100%",
    maxWidth: "700px",
    position: "absolute",
    zIndex: 1050,
    backgroundColor: "white",
    padding: "35px",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "10px",
  },
  category: {
    padding: "1rem",
    backgroundColor: "#f1f1f1",
    borderRadius: "10px",
  },
  categoryTitle: {
    fontSize: "1.25rem",
    color: "#007bff",
    marginBottom: "1rem",
  },
  categoryList: {
    listStyleType: "none",
    padding: 0,
  },
  categoryItem: {
    marginBottom: "0.5rem",
    fontSize: "1rem",
    color: "#333",
    cursor: "pointer",
  },
};
