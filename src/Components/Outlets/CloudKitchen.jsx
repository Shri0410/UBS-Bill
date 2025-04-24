import React from "react";
import Template from "./Template";
import Software from "../../assets/Apple.png";
import ServiceT from "./ServiceT";

const serviceData = [
  {
    image: Software,
    label: "Real-time billing & inventory sync",
    fontWeight: 600,
  },
  {
    image: Software,
    label: "GST-compliant invoicing",
    fontWeight: 700,
  },
  {
    image: Software,
    label: "Analytics Report",
    fontWeight: 700,
  },
  {
    image: Software,
    label: "Multi-store support",
    fontWeight: 700,
  }
];

export default function CloudKitchen() {
  return (
    <div>
      <Template
        header="Cloud Kitchen"
        imageOne="/src/assets/outlets/qsr.png"
        altOne="AI Collaboration"
        content="As strategic partners, we collaborate closely with clients, aligning our expertise with their goals. Through tailored solutions and open communication, we go beyond expectations, delivering innovative results and lasting value."
      />

      <div>
        <ServiceT title="Services" items={serviceData} />;
      </div>

      {/* <ServiceT /> */}
    </div>
  );
}
