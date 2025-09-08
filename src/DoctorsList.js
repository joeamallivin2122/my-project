import React from "react";
import { Link, useLocation } from "react-router-dom"; // ✅ Import useLocation
import "./DoctorList.css"; // Import CSS file

const doctors = [
  // ✅ Existing Doctors
  { id: 1, name: "Dr. Govindh Raj", specialty: "General Physician", experience: "4 Years", fee: "500", img: process.env.PUBLIC_URL + "/gov.webp",},// ✅ Corrected pathabout: "Dr. Govindh Raj has a strong commitment to delivering comprehensive medical care." 
  { id: 2,  name: "Dr. Vasantha Kumar", specialty: "Gynecologist", experience: "10 Years", fee: "670", img: process.env.PUBLIC_URL + "/vas.webp",}, // ✅ Corrected pathabout: "Dr. Vasantha Kumar specializes in health and gynecological treatments." 
  { id: 3, name: "Dr. Col Rajagopal A", specialty: "Dermatologist", experience: "6 Years", fee: "600", img: process.env.PUBLIC_URL + "/col.jpeg", about: "Dr. Jyothsna is a renowned dermatologist treating various skin conditions." },
  { id: 5, name: "Dr. Ramesh Kumar", specialty: "Neurologist", experience: "12 Years", fee: "490", img: "/ram.png", about: "Dr. Ramesh Kumar is an expert in neurology and brain disorders." },
  { id: 6, name: "Dr Mohan A T", specialty: "Gastroenterologist", experience: "35 Years", fee: "550", img: "/moh.png", about: "Dr. Susan Mathews specializes in digestive system diseases." },
  { id: 7, name: "Dr Kathiravan", specialty: "Pediatrician", experience: "7 Years", fee: "$400", img: "/kat.webp", about: "Dr. Kathiravan specializes in children's health, growth, and disease prevention." },
{ id: 8, name: "Dr. Jaya Kumar Reddy", specialty: "Pediatrician", experience: "25+ Years", fee: "800", img: "/jk.webp", about: "Dr. Jaya Kumar Reddy specializes in children's health, growth, and disease prevention." },
 { id: 8, name: "Dr. Prashanth P S", specialty: "General Physician", experience: "10+ Years", fee: "300", img: "/prpng.png", about: "Dr. Prashanth P S has extensive experience in general medicine." },
  { id: 9, name: "Dr. Jagadeesh C", specialty: "General Physician", experience: "20+ Years", fee: "450", img: "/jag.png", about: "Dr. Jagadeesh C is a highly skilled physician with 20+ years of experience." },
  { id: 10, name: "Dr. Jayashree Krishnan", specialty: "General Physician", experience: "17+ Years", fee: "300", img: "/ja.png", about: "Dr. Jayashree Krishnan is known for her patient-centric approach." },
  { id: 6, name: "Dr Aditya Shah", specialty: "Gastroenterologist", experience: "10+ Years", fee: "475", img: "/ad.png", about: "Dr. Susan Mathews specializes in digestive system diseases." },
  { id: 5, name: "Dr. Balasubramaniam S", specialty: "Neurologist", experience: "23 Years", fee: "900", img: "/dr.png", about: "Dr. Ramesh Kumar is an expert in neurology and brain disorders." },
  { id: 3, name: "Dr Muthu Subramaniam S", specialty: "Dermatologist", experience: "15+ Years", fee: "600", img: process.env.PUBLIC_URL + "/dm.png", about: "Dr. Jyothsna is a renowned dermatologist treating various skin conditions." },

];

const DoctorsList = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedSpecialty = params.get("specialty"); // ✅ Get specialty from URL

  // ✅ Filter doctors by selected specialty
  const filteredDoctors = selectedSpecialty 
    ? doctors.filter((doctor) => doctor.specialty === selectedSpecialty) 
    : doctors;

  return (
    <div className="container">
      <header className="header">
        <div className="nav-container">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/doctors">All Doctors</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <button className="admin-btn">Admin Panel</button>
            <button className="signup-btn">Create account</button>
          </nav>
        </div>
      </header>

      <div className="content">
        <aside className="sidebar">
          <button>General Physician</button>
          <button>Gynecologist</button>
          <button>Dermatologist</button>
          <button>Pediatricians</button>
          <button>Neurologist</button>
          <button>Gastroenterologist</button>
        </aside>

        {/* ✅ Display filtered doctors */}
        <main className="doctors-grid">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <img src={doctor.img} alt={doctor.name} />
                <span className="status">● Available</span>
                <h3>{doctor.name}</h3>
                <p>{doctor.specialty}</p>
                <p><strong>Experience:</strong> {doctor.experience}</p>
                <p><strong>Fee:</strong> {doctor.fee}</p>
                <Link to={`/doctor/${doctor.id}`}>
                  <button className="book-now-btn">Book Now</button>
                </Link>
              </div>
            ))
          ) : (
            <p className="no-doctors">No doctors found for {selectedSpecialty}</p>
          )}
        </main>
      </div>
    </div>
  );
};

export default DoctorsList;
