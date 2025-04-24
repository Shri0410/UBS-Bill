import React from "react";
import "./ServiceT.css";

export default function ServiceTemplate({ title, items }) {
  return (
    <div className="users-section">
      <div className="users-container">
        <h2>{title}</h2>
        <div className="users-grid">
          {items.map((item, index) => (
            <div key={index} className="user-card">
              <img src={item.image} alt={item.label} />
              <div
                className="user-count"
                style={{ fontWeight: item.fontWeight }}
              >
                {item.count}
              </div>
              <div
                className="user-label"
                style={{ fontWeight: item.fontWeight }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}