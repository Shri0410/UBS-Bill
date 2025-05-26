import React from "react";

import "../Components/Home.css";
import Software from "../assets/software.png";
import Crm from "../assets/crm.png";
import Salesman from "../assets/salesman.png";
import TravelAgency from "../assets/travelAgency.png";
import Indusind from "../assets/indusind-bank.png";
import Kotak from "../assets/Logo-Kotak-Mahindra.png";
import Bob from "../assets/BOB-logo.png";
import Sbi from "../assets/SBI-logo.png";
import Bom from "../assets/BOM-logo.png";
import Upi from "../assets/UPI-Black.png";
import Phonepay from "../assets/phonepay-logo.png";
import Gpay from "../assets/gpay-logo.png";
import Paytm from "../assets/Paytm-logo.png";
import Razorpay from "../assets/RazorPay-logo.png";
import Payu from "../assets/PayU-logo.png";

import QSR from "../assets/outlets/qsr.png";
import CloudKitchen from "../assets/outlets/CloudKitchen.png";
import Cafe from "../assets/outlets/Cafe.png";
import FoodCourt from "../assets/outlets/FoodCourt.png";
import FoodChain from "../assets/outlets/FoodChain.png";
import FoodTruck from "../assets/outlets/FoodTruck.png";
import IceCreamDesert from "../assets/outlets/IceCreamDesert.png";
import Backery from "../assets/outlets/Backery1.png";
import Restaurant from "../assets/outlets/Restaurant.png";
import Hotel from "../assets/outlets/Hotel.png";
import ZomatoLogo from "../assets/Zomato.png";
import SwiggyLogo from "../assets/Swiggy.png";
import UberEatsLogo from "../assets/Uber.png";
import KFC from "../assets/KFC.png";
import Aroma from "../assets/Aroma.png";
import BurgerKing from "../assets/BurgerKing.png";
import GraceIndia from "../assets/GraceIndia.png";
import IndianFlames from "../assets/IndianFlames.png";
import IndianFood from "../assets/IndianFood.png";
import RajvedhuImage from "../assets/RajvedhuImage.png";
import ShopeeFood from "../assets/ShopeeFood.png";
import MobileIcon from "../assets/Mobile.png";
import TabletIcon from "../assets/Tablet.png";
import LaptopIcon from "../assets/Laptop.png";
import DesktopIcon from "../assets/Desktop.png";
import AndroidLogo from "../assets/Android.png";
import AppleLogo from "../assets/Apple.png";
import WindowsLogo from "../assets/Windows.png";
import LinuxLogo from "../assets/Linux.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
// import Google from "./GoogleReview";

import HeroComp from "./HeroComp";
import RestaurantPOS from "./Outlets/RestaurantPOS";
import RetailPOS from "./Outlets/RetailPOS";
import CompanyHigh from "./CompanyHigh";
import ContactForm from "./ContactForm";

const Home = () => {
  const userTypes = [
    {
      image: Software,
      count: "2000+",
      label: "POS Software Users",
      fontWeight: 600,
    },
    {
      image: Salesman,
      count: "1000+",
      label: "Salesman Tracker",
      fontWeight: 700,
    },
    {
      image: Crm,
      count: "250+",
      label: "CRM Software Users",
      fontWeight: 700,
    },
    {
      image: TravelAgency,
      count: "100+",
      label: "Travel Agency Software Users",
      fontWeight: 700,
    },
  ];

  const clients = [
    { name: "Indusind", logo: Indusind },
    { name: "Swagath", logo: Kotak },
    { name: "Tunday Kababi", logo: Bob },
    { name: "One Bite", logo: Sbi },
    { name: "Arsalan", logo: Bom },
    { name: "Pramod", logo: Upi },
    { name: "Al Kausar", logo: Phonepay },
    { name: "South Indian", logo: Gpay },
    { name: "Pramod", logo: Paytm },
    { name: "Al Kausar", logo: Razorpay },
    { name: "South Indian", logo: Payu },
  ];

  const partners = [
    { name: "BurgerKing", logo: BurgerKing },
    { name: "GraceIndia", logo: GraceIndia },
    { name: "IndianFlame", logo: IndianFlames },
    { name: "IndianFood", logo: IndianFood },
    { name: "Rajvedhulin", logo: RajvedhuImage },
    { name: "ShopeeFoc", logo: ShopeeFood },
    { name: "KFC", logo: KFC },
    { name: "Aroma", logo: Aroma },
  ];

  const outletData = [
    { icon: QSR, label: "QSR" },
    { icon: CloudKitchen, label: "Cloud Kitchens" },
    { icon: FoodCourt, label: "Food Court" },
    { icon: FoodChain, label: "Food Chain" },
    { icon: FoodTruck, label: "Food On Wheels" },
    { icon: IceCreamDesert, label: "Ice Cream & Desert" },
    { icon: Backery, label: "Bakeries" },
    { icon: Restaurant, label: "Restaurant" },
    { icon: Cafe, label: "Cafes" },
    { icon: Hotel, label: "Hotel" },
  ];

  return (
    <div className="home-page">
      <HeroComp />

        <RestaurantPOS />

        <RetailPOS />

        <div className="integration-boxes">
          {/* First Container - Food Delivery */}
          <div className="parallelogram-box integration-card">
            <div className="box-content">
              <h4 className="box-title">Integration</h4>
              <div className="integration-logos">
                <img src={ZomatoLogo} alt="Zomato" className="food-logo" />
                <img src={SwiggyLogo} alt="Swiggy" className="food-logo" />
                <img src={UberEatsLogo} alt="Uber Eats" className="food-logo" />
              </div>
            </div>
          </div>

          {/* Second Container - Devices */}
          <div className="parallelogram-box device-card">
            <div className="box-content">
              <h4 className="box-title">Hardware</h4>
              <div className="device-logos">
                <img src={MobileIcon} alt="Mobile" className="device-icon" />
                <img src={TabletIcon} alt="Tablet" className="device-icon" />
                <img src={DesktopIcon} alt="Desktop" className="device-icon" />
                <img src={LaptopIcon} alt="Laptop" className="device-icon" />
              </div>
            </div>
          </div>

          {/* Third Container - OS */}
          <div className="parallelogram-box os-card">
            <div className="box-content">
              <h4 className="box-title">Operating Systems</h4>
              <div className="os-logos">
                <img src={AndroidLogo} alt="Android" className="os-icon" />
                <img src={AppleLogo} alt="Apple" className="os-icon" />
                <img src={WindowsLogo} alt="Windows" className="os-icon" />
                <img src={LinuxLogo} alt="Linux" className="os-icon" />
              </div>
            </div>
          </div>
        </div>

        <div className="users-section">
          <div className="users-container">
            <h2>Trusted By Thousands</h2>
            <div className="users-grid">
              {userTypes.map((userType, index) => (
                <div key={index} className="user-card">
                  <img src={userType.image} alt={userType.label} />
                  <div
                    className="user-count"
                    style={{ fontWeight: userType.fontWeight }}
                  >
                    {userType.count}
                  </div>
                  <div
                    className="user-label"
                    style={{ fontWeight: userType.fontWeight }}
                  >
                    {userType.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="partners-section">
          <div className="partners-container">
            <h2>Our Clients</h2>
            <div className="partners-slider">
              <div className="partners-track">
                {[...partners, ...partners].map((partner, index) => (
                  <div key={index} className="partner-card">
                    <img src={partner.logo} alt={partner.name} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <CompanyHigh />

        <div className="clients-section">
          <div className="clients-container">
            <h2>Our Partners</h2>
            <div className="clients-slider">
              <div className="clients-track">
                {[...clients, ...clients].map((client, index) => (
                  <div key={index} className="client-card">
                    <img src={client.logo} alt={client.name} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="outlets-wrapper">
          <div className="outlets-section">
            <h2>Outlet Types</h2>
            <p className="outlet-subtitle">
              UBS Bill's Restaurant Management POS is built for all types of
              restaurant sizes and formats from single outlets to 100+ outlet
              chains. Select your format to see how UBSBill can help you run
              better.
            </p>
            <div className="outlets-grid">
              {outletData.map((outlet, index) => (
                <div key={index} className="outlet-card">
                  <div className="outlet-icon-bg">
                    <img src={outlet.icon} alt={outlet.label} />
                  </div>
                  <p>{outlet.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

          <ContactForm />
      </div>
  );
};

export default Home;