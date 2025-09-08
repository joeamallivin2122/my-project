import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CancelAppointment.css";

const CancelAppointment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const patient = location.state?.patient || {};

  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!reason) {
      alert("Please provide a reason for cancellation.");
      return;
    }

    setSubmitted(true); // Show success message
    setTimeout(() => navigate("/doctor-dashboard"), 3000); // Redirect after 3 seconds
  };

  return (
    <div className="cancel-appointment">
      {!submitted ? (
        <>
          <h2>Cancel Appointment</h2>
          <p><strong>Patient:</strong> {patient.name}</p>
          <p><strong>Age:</strong> {patient.age}</p>
          <p><strong>Date:</strong> {patient.date}</p>
          <p><strong>Time:</strong> {patient.time}</p>
          
          <label>Reason for Cancellation:</label>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows="4" />
          
          <button onClick={handleSubmit}>Submit</button>
          <button onClick={() => navigate("/doctor-dashboard")}>Go Back</button>
        </>
      ) : (
        <div className="success-box">
          <div className="success-icon">
            ✔
          </div>
          <h3>Your appointment was cancelled successfully!</h3>
        </div>
      )}
    </div>
  );
};

export default CancelAppointment;
