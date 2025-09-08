import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./DoctorProfile.css"; 

const doctors = [
  // ✅ Existing Doctors
  { id: 1, name: "Dr. Govindh Raj", specialty: "General Physician", experience: "4 Years", fee: "Rs 500", img: process.env.PUBLIC_URL + "/gov.webp",},// ✅ Corrected pathabout: "Dr. Govindh Raj has a strong commitment to delivering comprehensive medical care." 
  { id: 2,  name: "Dr. Vasantha Kumar", specialty: "Gynecologist", experience: "10 Years", fee: "Rs 700", img: process.env.PUBLIC_URL + "/vas.webp",}, // ✅ Corrected pathabout: "Dr. Vasantha Kumar specializes in health and gynecological treatments." 
  { id: 3, name: "Dr. Col Rajagopal A", specialty: "Dermatologist", experience: "6 Years", fee: "Rs 600", img: process.env.PUBLIC_URL + "/col.jpeg", about: "Dr. Jyothsna is a renowned dermatologist treating various skin conditions." },
  { id: 5, name: "Dr. Ramesh Kumar", specialty: "Neurologist", experience: "12 Years", fee: "Rs 490", img: "/ram.png", about: "Dr. Ramesh Kumar is an expert in neurology and brain disorders." },
  { id: 6, name: "Dr Mohan A T", specialty: "Gastroenterologist", experience: "35 Years", fee: "Rs 475", img: "/moh.png", about: "Dr. Susan Mathews specializes in digestive system diseases." },
  {id: 7, name: "Dr Kathiravan", specialty: "pediatrician", experience: "7 Years", fee: "Rs 375", img: "/kat.webp", about: "Dr. Kathiravan specializes in children's health, growth, and disease prevention. " },
  {id: 7, name: "Dr. Jaya Kumar Reddy", specialty: "pediatrician", experience: "25+ Years", fee: "Rs 800", img: "/jk.webp", about: "Dr. Kathiravan specializes in children's health, growth, and disease prevention. " },
  { id: 8, name: "Dr. Prashanth P S", specialty: "General Physician", experience: "10+ Years", fee: "Rs 300", img: "/prpng.png", about: "Dr. Prashanth P S has extensive experience in general medicine." },
  { id: 9, name: "Dr. Jagadeesh C", specialty: "General Physician", experience: "20+ Years", fee: "Rs 450", img: "/jag.png", about: "Dr. Jagadeesh C is a highly skilled physician with 20+ years of experience." },
  { id: 10, name: "Dr. Jayashree Krishnan", specialty: "General Physician", experience: "17+ Years", fee: "Rs 300", img: "/ja.png", about: "Dr. Jayashree Krishnan is known for her patient-centric approach." },
];

const bookingSlots = {
  "TUE 18": ["11:00 am", "12:00 pm", "1:30 pm", "03:00 pm", "04:00 pm", "05.00 pm"],
  "WED 19": ["10:00 am", "11:30 am", "01:00 pm", "03:00 pm"],
  "THU 20": ["09:00 am", "10:30 am", "12:00 pm", "02:00 pm", "04:00 pm"],
  "FRI 21": ["11:00 am", "12:30 pm", "01:30 pm", "03:30 pm"],
  "SAT 22": ["08:00 am", "10:00 am", "12:00 pm", "02:30 pm"],
  "SUN 23": ["09:30 am", "11:30 am", "01:30 pm"],
};

const DoctorProfile = () => {
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState("TUE 18");
  const [selectedTime, setSelectedTime] = useState(null);
  const navigate = useNavigate(); 

  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  if (!doctor) {
    return <h2>Doctor Not Found</h2>;
  }

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">🩺 </div>
        <div className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/doctors">ALL DOCTORS</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
          <button className="admin-btn">Admin Panel</button>
        </div>
        <button className="create-account">Create account</button>
      </nav>

      <div className="profile-container">
        <div className="doctor-image">
          <img src={doctor.img} alt={doctor.name} />
        </div>
        <div className="doctor-info">
          <h2>{doctor.name} <span className="verified">✔</span></h2>
          <p className="specialization">{doctor.specialty} <span className="experience">{doctor.experience}</span></p>
          <h3>About <span className="info-icon">ℹ</span></h3>
          <p className="bio">{doctor.about}</p>
          <p className="fee"><strong>Appointment fee: </strong> <span className="price">{doctor.fee}</span></p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className="booking-section">
        <h3>Booking slots</h3>
        <div className="date-slots">
          {Object.keys(bookingSlots).map((date) => (
            <button
              key={date}
              className={`slot ${selectedDate === date ? "selected" : ""}`} 
              onClick={() => {
                setSelectedDate(date);
                setSelectedTime(null);
              }}
            >
              {date}
            </button>
          ))}
        </div>

        <div className="time-slots">
          {bookingSlots[selectedDate]?.map((time) => (
            <button
              key={time}
              className={`slot ${selectedTime === time ? "selected" : ""}`} 
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>

        <button
          className="book-btn"
          disabled={!selectedTime}
          onClick={() =>
            navigate(
              `/book-appointment/${id}?doctor=${encodeURIComponent(doctor.name)}&date=${selectedDate}&time=${selectedTime}&fee=${doctor.fee}`
            )
          }
                    >
          Book an appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorProfile;
