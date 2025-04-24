import React from "react";
import "./Template.css";
import { Button } from "bootstrap";

export default function Template({ imageOne, altOne = "Image One", content }) {
  return (
    <div className="hero-section">
      <div className="content-section">
        <div className="image-pair">
          <img src={imageOne} alt={altOne} />
          {/* <img src={imageTwo} alt={altTwo} /> */}
        </div>
        <div className="content-text">
          {/* <h2>{header}</h2>*/}
          <p>{content}</p>
          {/* <Button>Book a Demo</Button>  */}
        </div>
      </div>
    </div>
  );
}
