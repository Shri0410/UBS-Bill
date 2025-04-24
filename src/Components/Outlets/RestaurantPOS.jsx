import React from 'react';
import Template from './Template';
import cadImg from '../../assets/qsr.png'; 
import ServiceT from './ServiceT';



const servicesList = [
    {
      label: "CAD Software & FEA Training",
      image: cadImg,
      description: "Comprehensive CAD and Finite Element Analysis training using industry-standard tools.",
      borderClass: "orange-border",
      textClass: "blue-text"
    },
    {
      label: "Corporate & College Training",
      image: cadImg,
      description: "Customized training sessions for students and professionals to boost their tech skills.",
      borderClass: "blue-border",
      textClass: "orange-text"
    },
    {
      label: "Design Project Outsourcing",
      image: cadImg,
      description: "Outsource your design work to our expert team and get high-quality results on time.",
      borderClass: "orange-border",
      textClass: "blue-text"
    },
    {
      label: "Staff Solutions",
      image: cadImg,
      description: "Get highly qualified tech talent for your projects and boost productivity instantly.",
      borderClass: "blue-border",
      textClass: "orange-text"
    },
  ];

export default function RestaurantPOS() {


  return (
    <div>
    <Template
    imageOne="/src/assets/outlets/qsr.png"
    altOne="AI Collaboration"
    // hearder="Restaurant POS"
    content="As strategic partners, we collaborate closely with clients, aligning our expertise with their goals. Through tailored solutions and open communication, we go beyond expectations, delivering innovative results and lasting value."
    />
    
    {/* <div>
      <ServicesSection title="What We Offer" services={servicesList} />
    </div> */}

        <ServiceT/>
    </div>
  );
}
