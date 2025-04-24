import React from "react";
import whatsapp from "./assets/whatsapp.png";
import { useNavigate } from "react-router-dom";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import Aboutus from "./Components/Aboutus";
import Footer from "./Layouts/Footer";
import NavPage from "./Layouts/NavPage";
import EnquiryPopup from "./Components/EnquiryPopup";
import "./Components/EnquiryPopup.css";
import CourseEnquiry from "./Components/Outlets/CourseEnquiry";
import RestaurantPOS from "./Components/Outlets/RestaurantPOS";

function App() {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/enquiry");
  };

  return (

    <>
      {/* Navbar */}
      <NavPage />

      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/Aboutus" element={<Aboutus />} />
        <Route exact path="/Contact" element={<Contact />} />
        <Route exact path="/Footer" element={<Footer />} />
        <Route exact path="/enquiry" element={<EnquiryPopup/>} />
        <Route exact path="/courseinquiry" element={<CourseEnquiry />} />
        <Route exact path="/restpos" element={<RestaurantPOS />} />
      </Routes>

      {/* Floating Button Apply */}

      <a
        onClick={handleClick}
        className="pencil-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        Apply for Franchise
      </a>


      {/* Floating Button Apply */}

      <EnquiryPopup />

      <div
        className="whatsapp-button-container"
        style={{
          zIndex: 6,
          right: "1rem",
          padding: "1rem",
          left: "initial",
        }}
      >
        <a
          href="https://wa.me/918888214460?text=Hello+I+need+more+information+about+Career+Hub+Technology"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={whatsapp}
            width="50"
            alt="WhatsApp"
            className="whatsapp-icon"
          />
        </a>
      </div>
      <Footer />
    </>
  );
}

export default App;
