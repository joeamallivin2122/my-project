import React from "react";
import { Link } from "react-router-dom";
import SpecialitySection from "./SpecialitySection"; // ✅ Import SpecialitySection
//import "./styles.css";

const Home = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo"></div>
        <div className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/doctors">ALL DOCTORS</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
          <Link to="/admin">
            <button className="admin-btn">Admin Panel</button>
          </Link>
        </div>

        {/* Signup Button */}
        <Link to="/signup">
          <button className="create-account">Create account</button>
        </Link>
      </nav>
      {/* Hero Section */}a
      <div className="hero">
      <h1 className="hero-title">Book Appointment <br /> With Trusted Doctors</h1>
   <p>
        <br  />
         <br      /> Simply browse through our extensive list of trusted doctors,<br/>
          schedule your appointment hassle-free.
        </p>
        

        {/* ✅ Link to Doctors Page */}
        <Link to="/doctors">
          <button className="book-btn">Book appointment →</button>
        </Link>
      </div>

      {/* ✅ Speciality Section Below Hero */}
      <SpecialitySection />
    </div>
  );
};

export default Home;