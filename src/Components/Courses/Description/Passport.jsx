import React from "react";
import "./Description.css";

export default function AutoCad() {
  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title"></h1>
        <div className="desc-content">
          <p className="desc-text left">
           
              <h1>📄 List of Documents Required for Passport</h1>
              <ul>
                <li>🗳️ Voter ID Card</li>
                <li>🆔 Aadhaar Card / E-Aadhaar</li>
                <li>💳 PAN Card</li>
                <li>🚗 Driving Licence</li>
                <li>🎂 Birth Certificate</li>
                <li>📦 Ration Card</li>
                <li>🎓 10th Standard Marks Card</li>
                <li>🏦 Bank Passbook with Photo</li>
              </ul>
          </p>
        </div>
      </div>
    </section>
  );
}
