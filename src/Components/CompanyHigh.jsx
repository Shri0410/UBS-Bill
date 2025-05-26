import React from "react";
import "./CompanyHigh.css";

export default function CompanyHighlights() {
  return (
    <div className="company-highlights">
      <div className="highlights-wrapper">
        <div className="highlights-header">
          <h2 className="highlights-title">Company Highlights</h2>
          <p className="highlights-subtitle">Powering 2,000+ Restaurants</p>
        </div>

        <div className="highlights-stats">
          <div className="highlight-card">
            <div className="highlight-icon">🍽</div>
            <div className="highlight-count">1200+</div>
            <div className="highlight-label">Happy Restaurants</div>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🌍</div>
            <div className="highlight-count">30+</div>
            <div className="highlight-label">Cities</div>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">💻</div>
            <div className="highlight-count">1</div>
            <div className="highlight-label">Platform</div>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">🛒</div>
            <div className="highlight-count">10k+</div>
            <div className="highlight-label">Daily Orders</div>
          </div>
        </div>
      </div>
    </div>
  );
}
