import React from "react";
import cafeMenu from "../../assets/rest.png";
import "../Outlets/RestaurantPOS.css";


export default function RestaurantPOS() {
  return (
    <div className="restaurant-system-section">
      <div className="restaurant-container" style={{ marginTop: "25px" }}>
        <div className="restaurant-image">
          <img src={cafeMenu} alt="Cafe Menu" />
        </div>

        <div className="restaurant-content">
          <h2>Restaurant Billing Software</h2>
          <p>
            UBSBill stands as a premier provider of cloud-based, comprehensive technology
            solutions tailored for a diverse range of food businesses including Restaurants, Bars,
            Cafés, QSRs, Ice-cream Shops, Bakeries, and Cake Shops.
          </p>
          <p>
            Our suite of services empowers food establishments, from individual outlets to expansive
            chains, to efficiently manage crucial operations such as billing, QR Code Ordering Platform,
            CRM, Customer Loyalty programs, Aggregator integrations, Analytics, Inventory, Recipe and
            Wastage Management, Centralized Menu Management, Vendor Management, and more.
          </p>
          <p>
            With a significant footprint, UBSBill has garnered the trust of over 1500+ customers across
            15+ cities.
          </p>
        </div>
      </div>
    </div>
  );
}
