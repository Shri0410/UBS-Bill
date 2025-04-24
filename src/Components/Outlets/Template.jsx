import React from 'react';
import './Template.css';

export default function Template({
  heading,
  subheading,
  highlight,
  imageSrc,
  imageAlt = "Hero Image"
}) {
  return (
    <div className="hero-section">
      <div className="hero-text">
        <h1>
          {heading} <span className="highlight">{highlight}</span>
        </h1>
        <p>{subheading}</p>
        <button className="btn btn-primary">Book A Demo</button>
      </div>
      <div className="hero-image">
        <img src={imageSrc} alt={imageAlt} />
      </div>
    </div>
  );
}
