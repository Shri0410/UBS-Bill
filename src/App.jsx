import React from "react";
import whatsapp from "./assets/whatsapp.png";
import { useNavigate } from "react-router-dom";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Course from "./Components/Course";
import Contact from "./Components/Contact";
import Aboutus from "./Components/Aboutus";
import Footer from "./Layouts/Footer";
import NavPage from "./Layouts/NavPage";
import Abhyasika from "./Components/Abhyasika";
import International from "./Components/International";

import AutoCad from "./Components/Courses/Description/AutoCad";
import Catia from "./Components/Courses/Description/Catia";
import Creo from "./Components/Courses/Description/Creo";
import Solidworks from "./Components/Courses/Description/Solidworks";
import NxTraininng from "./Components/Courses/Description/NxTraininng";
import Java from "./Components/Courses/Description/Java";
import Python from "./Components/Courses/Description/Python";
import Cpp from "./Components/Courses/Description/Cpp";
import Level1 from "./Components/Courses/Description/Level1";
import Graphic from "./Components/Courses/Description/Graphic";
import Adobe from "./Components/Courses/Description/Adobe";
import Photoshop from "./Components/Courses/Description/Photoshop";
import Corel from "./Components/Courses/Description/Corel";
import Powerbi from "./Components/Courses/Description/Powerbi";
import DA from "./Components/Courses/Description/Dataa";
import Datasci from "./Components/Courses/Description/Datasci";
import Acc from "./Components/Courses/Description/Acc";
import Msofc from "./Components/Courses/Description/Msofc";
import Career from "./Components/Career";
import EnquiryPopup from "./Components/EnquiryPopup";
import "./Components/EnquiryPopup.css";
import CourseEnquiry from "./Components/Courses/CourseEnquiry";
import AdvancedExcel from "./Components/Courses/Description/AdvancedExcel";
import Tally from "./Components/Courses/Description/Tally";
import FrontEnd from "./Components/Courses/Description/Frontend";
import Illustrator from "./Components/Courses/Description/Illustrator";
import DigitalMarketing from "./Components/Courses/Description/DigitalMarketing";
import Video from "./Components/Courses/Description/Video";
import Japanese from "./Components/Courses/Description/Jappanese";
import Wvisa from "./Components/Courses/Description/Wvisa";
import Tvisa from "./Components/Courses/Description/Tvisa";
import Ielts from "./Components/Courses/Description/Ielts";
import Passport from "./Components/Courses/Description/Passport";
import Civilcad from "./Components/Courses/Description/Civilcad";
import CivilRevitArchitecture from "./Components/Courses/Description/CivilRevitArchitecture";
import Civil3DsMaxStudio from "./Components/Courses/Description/Civil3DsMaxStudio";
import Etabs from "./Components/Courses/Description/Etabs";
import MXRoad from "./Components/Courses/Description/mx";
import Staad from "./Components/Courses/Description/Staad";
import Internship from "./Components/Internship";
import Mainzone from "./Components/Courses/Description/Mainzone";
import Freezone from "./Components/Courses/Description/Freezone";
import Automotive1 from "./Components/Courses/Description/Automotive1";
import Automotive2 from "./Components/Courses/Description/Automotive2";
import Automotive3 from "./Components/Courses/Description/Automotive3";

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
        <Route exact path="/course" element={<Course />} />
        <Route exact path="/Aboutus" element={<Aboutus />} />
        <Route exact path="/international" element={<International />} />
        <Route exact path="/Contact" element={<Contact />} />
        <Route exact path="/Footer" element={<Footer />} />
        <Route exact path="/abhyasika" element={<Abhyasika />} />
{/* Courses */}
        <Route exact path="/autocad" element={<AutoCad />} />
        <Route exact path="/catia" element={<Catia />} />
        <Route exact path="/creo" element={<Creo />} />
        <Route exact path="/solidworks" element={<Solidworks />} />
        <Route exact path="/nx12" element={<NxTraininng />} />
        <Route exact path="/cpp" element={<Cpp />} />
        <Route exact path="/java" element={<Java />} />
        <Route exact path="/python" element={<Python />} />
        <Route exact path="/photoshop" element={<Photoshop />} />
        <Route exact path="/level1" element={<Level1 />} />
        <Route exact path="/japan" element={<Japanese/>} />
        <Route exact path="/workvisa" element={<Wvisa/>} />
        <Route exact path="/tvisa" element={<Tvisa/>} />
        <Route exact path="/ielts" element={<Ielts/>} />
        <Route exact path="/passport" element={<Passport/>} />
        <Route exact path="/graphic" element={<Graphic />} />
        <Route exact path="/adobe" element={<Adobe />} />
        <Route exact path="/photo" element={<Photoshop />} />
        <Route exact path="/corel" element={<Corel />} />
        <Route exact path="/da" element={<DA />} />
        <Route exact path="/power" element={<Powerbi />} />
        <Route exact path="/datascience" element={<Datasci />} />
        <Route exact path="/acc" element={<Acc />} />
        <Route exact path="/msofc" element={<Msofc />} />
        <Route exact path="/adexcel" element={<AdvancedExcel />} />
        <Route exact path="/frontend" element={<FrontEnd />} />
        <Route exact path="/tally" element={<Tally />} />
        <Route exact path="/illustrator" element={<Illustrator />} />
        <Route exact path="/dm" element={<DigitalMarketing />} />
        <Route exact path="/video" element={<Video />} />
        <Route exact path="/civil-autocad" element={<Civilcad />} />
        <Route exact path="/revit-str" element={<CivilRevitArchitecture />} />
        <Route exact path="/civil-3d" element={<Civil3DsMaxStudio />} />
        <Route exact path="/staad-pro" element={<Staad />} />
        <Route exact path="/etabs" element={<Etabs />} />
        <Route exact path="/mx-road" element={<MXRoad />} />
        <Route exact path="/career" element={<Career />} />
        <Route exact path="/automotive1" element={<Automotive1 />} />
        <Route exact path="/automotive2" element={<Automotive2 />} />
        <Route exact path="/automotive3" element={<Automotive3 />} />
        <Route exact path="/freezone" element={<Freezone />} />
        <Route exact path="/mainzone" element={<Mainzone />} />
        <Route exact path="/enquiry" element={<EnquiryPopup/>} />
        <Route exact path="/courseinquiry" element={<CourseEnquiry />} />
        <Route exact path="/internship" element={<Internship />} />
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
