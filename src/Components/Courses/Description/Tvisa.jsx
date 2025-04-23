import React from "react";
import "./Description.css";
import International from "../../International";

export default function Tvisa() {
  return (
    <div>
      <International/>
      <section className="desc-section">
        <div className="desc-container">
          <h1 className="desc-title">Dubai E Visa/Tourist Visa</h1>
          <div className="desc-content">
            <p className="desc-text left">
              <h1>VISA</h1>
              <h2>Dubai E Visa / Dubai Tourist Visa</h2>

              <h3>1. Visa Types and Fees:</h3>
              <ul>
                <li>
                  <strong>Tourist Visa (Single Entry):</strong>
                  <ul>
                    <li>30-day visa</li>
                    <li>60-day visa</li>
                  </ul>
                </li>
                <li>
                  <strong>Transit Visa:</strong>
                  <ul>
                    <li>48-hour visa</li>
                    <li>96-hour visa</li>
                  </ul>
                </li>
              </ul>

              <h3>2. Application Process:</h3>
              <ul>
                <li>
                  <strong>Through Airlines:</strong>
                  <ul>
                    <li>
                      <strong>Emirates Airlines:</strong> Offers visa services
                      for passengers traveling with them.
                    </li>
                    <li>
                      <strong>Air India:</strong> Provides an online visa
                      application platform.
                    </li>
                  </ul>
                </li>
              </ul>

              <h3>3. Required Documents:</h3>
              <ul>
                <li>A valid passport with at least six months' validity</li>
                <li>Recent passport-sized photograph</li>
                <li>Confirmed return flight tickets</li>
                <li>Proof of accommodation in the UAE</li>
                <li>Financial statements demonstrating sufficient funds</li>
              </ul>

              <h3>4. Processing Time:</h3>
              <ul>
                <li>
                  <strong>Normal Processing:</strong> 3–4 working days
                </li>
                <li>
                  <strong>Express Processing:</strong> 36 hours
                </li>
              </ul>

              <h3>5. Visa on Arrival:</h3>
              <p>
                Indian citizens holding a valid US visit visa, green card, UK
                residence visa, or EU residence visa can obtain a visa on
                arrival for a maximum stay of 14 days, provided the visa or
                green card is valid for at least six months from the date of
                arrival.
              </p>

              <h3>6. Extensions:</h3>
              <p>
                Tourist visas can be extended twice for 30 days each time. The
                extension fee is AED 850 per extension.
              </p>

              <h3>7. Important Notes:</h3>
              <ul>
                <li>
                  Ensure all information provided is accurate to avoid delays or
                  rejections.
                </li>
                <li>
                  Always check the latest visa requirements before traveling, as
                  policies may change.
                </li>
              </ul>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
