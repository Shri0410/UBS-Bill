import React from "react";
import "./HeroComp.css";
import Banner from "../assets/HomeMain.png";


export default function RetailPOS() {
  return (
        <div className="hero-wrapper">
        <div className="hero-container">
            <div className="hero-text">
            <h1 className="hero-title">
                Revolutionize Your{" "}
                <span className="hero-highlight">Restaurant Management</span>
            </h1>
            <p className="hero-description">
                The ultimate all-in-one solution designed to streamline operations
                for QSR, Cloud Kitchen, Food Court, Restaurant, Cafe, Hotel. Boost
                efficiency, reduce costs, and delight your customers.
            </p>
            </div>

            <div className="hero-img-wrapper">
            <img
                src={Banner}
                alt="Restaurant Management Dashboard"
                className="hero-banner-img"
            />
            </div>
        </div>
        </div>
  );
}
