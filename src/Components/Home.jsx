import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import Caro from "../Layouts/Caro"

import Banner1 from "../assets/Banner1.jpg";
import Banner2 from "../assets/Banner2.jpg";
import Banner3 from "../assets/Banner3.jpg";
import Banner4 from "../assets/Banner4.jpg";
import Banner5 from "../assets/Banner5.jpg";
import Banner6 from "../assets/Banner6.jpg";

import About from "./Aboutus";
import Google from "./Google";


export default function Home() {
  const carouselItems = [
    {
      imgPath: Banner1,
      ctaText: "Enroll Now",
      ctaLink: "/courseinquiry",
    },
    {
      imgPath: Banner2,
      ctaText: "Start Learning",
      ctaLink: "/courseinquiry",
    },
    {
      imgPath: Banner3,
      ctaText: "Join Now",
      ctaLink: "/courseinquiry",
    },
    {
      imgPath: Banner4,
      
      ctaText: "Get Started",
      ctaLink: "/courseinquiry",
    },
    {
      imgPath: Banner5,
      ctaText: "Explore Courses",
      ctaLink: "/courseinquiry",
    },
    {
      imgPath: Banner6,
      ctaText: "Start Now",
      ctaLink: "/courseinquiry",
    },
  ];

  return (
    <div>
      <Caro carouselItems={carouselItems} />
      <About />
      <Google />
    </div>
  );
}
