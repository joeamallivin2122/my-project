import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import "./SpecialitySection.css";

const specialities = [
  { name: "General Physician", className: "general-physician", specialty: "General Physician" },
  { name: "Gynecologist", className: "gynecologist", specialty: "Gynecologist" },
  { name: "Dermatologist", className: "dermatologist", specialty: "Dermatologist" },
  { name: "Pediatrician", className: "pediatrician", specialty: "Pediatrician" },
  { name: "Neurologist", className: "neurologist", specialty: "Neurologist" },
  { name: "Gastroenterologist", className: "gastroenterologist", specialty: "Gastroenterologist" },
];

const SpecialitySelection = () => {
  const navigate = useNavigate(); // ✅ Hook for navigation

  const handleSpecialityClick = (specialty) => {
    navigate(`/doctors?specialty=${encodeURIComponent(specialty)}`); // ✅ Redirect with specialty filter
  };

  return (
    <div className="speciality-container">
      <h2 className="speciality-title">Find by Speciality</h2>
      <p className="speciality-subtitle">
        Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
      </p>
      <div className="speciality-list">
        {specialities.map((speciality, index) => (
          <div 
            key={index} 
            className="speciality-item" 
            onClick={() => handleSpecialityClick(speciality.specialty)}
          >
            <div className={`speciality-icon ${speciality.className}`}></div>
            <p className="speciality-name">{speciality.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecialitySelection;
