import React from "react";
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
import UBSBill from "./Components/UBUBill";
import Associate from "./Components/Associate";

function App() {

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
        <Route exact path="/UBSBill" element={<UBSBill />} />
        <Route exact path="/Associate" element={<Associate />} />
      </Routes>

      {/* Floating Button Apply */}



      {/* Floating Button Apply */}

      <EnquiryPopup />
      <Footer />
    </>
  );
}

export default App;
