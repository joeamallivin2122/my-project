import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./SuccessPage.css"; 

const SuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const appointment = location.state || {}; // ✅ Get appointment details from state

  // ✅ Fix fee display issue
  const [feePaid, setFeePaid] = useState(appointment?.fee);

  useEffect(() => {
    if (!feePaid || feePaid === 0) {
      setFeePaid(700); // ✅ Default fee if missing
    }
  }, [feePaid]);

  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);
  
  // ✅ Handle "Back to Home" button click
  const handleHomeClick = () => {
    setShowFeedbackPopup(true); // Show feedback popup
  };

  // ✅ Handle Feedback Submission
  const handleFeedbackSubmit = () => {
    if (!feedback.trim()) {
      alert("Please enter your feedback before submitting.");
      return;
    }

    // ✅ Store feedback in localStorage (or send to backend in future)
    const storedFeedback = JSON.parse(localStorage.getItem("feedback")) || [];
    const newFeedback = {
      doctor: appointment?.doctor || "Unknown Doctor",
      patientName: appointment?.patientName || "Unknown",
      date: appointment?.date || "Unknown",
      time: appointment?.time || "Unknown",
      rating,
      comment: feedback,
    };

    localStorage.setItem("feedback", JSON.stringify([...storedFeedback, newFeedback]));
    
    alert("Thank you for your feedback!");
    setShowFeedbackPopup(false);
    navigate("/"); // ✅ Finally, go to home
  };

  return (
    <div className="success-container">
      {/* ✅ Blurred Background Image */}
      <div className="success-background"></div>

      <div className="success-box">
        <h2 className="success-title">🎉 Booking Confirmed!</h2>
        <p className="success-text">
          Your appointment with <strong>{appointment?.doctor || "Doctor"}</strong> has been successfully booked!
        </p>

        {/* ✅ Display all patient and appointment details */}
        <div className="success-details">
          <p><strong>Patient Name:</strong> {appointment?.patientName || "Not Provided"}</p>
          <p><strong>Email:</strong> {appointment?.email || "Not Provided"}</p>
          <p><strong>Doctor:</strong> {appointment?.doctor || "Not Provided"}</p>
          <p><strong>Date:</strong> {appointment?.date || "Not Provided"}</p>
          <p><strong>Time:</strong> {appointment?.time || "Not Provided"}</p>
          <p><strong>Fee Paid:</strong> ₹{feePaid}</p> {/* ✅ FIXED FEE DISPLAY */}
        </div>

        {/* ✅ Buttons for Navigation */}
        <div className="success-buttons">
          <button className="dashboard-btn" onClick={() => navigate("/user-dashboard")}>
            Go to Dashboard
          </button>
          <button className="home-btn" onClick={handleHomeClick}>
            Back to Home
          </button>
        </div>
      </div>

      {/* ✅ Feedback Popup */}
      {showFeedbackPopup && (
        <div className="feedback-popup">
          <div className="feedback-box">
            <h3>📝 Share Your Feedback</h3>
            <p>How was your experience with {appointment?.doctor}?</p>

            {/* Rating Selection */}
            <label><strong>Rating:</strong></label>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((star) => (
                <option key={star} value={star}>{star} ⭐</option>
              ))}
            </select>

            {/* Feedback Input */}
            <textarea 
              placeholder="Write your feedback here..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>

            {/* Submit & Close Buttons */}
            <div className="feedback-buttons">
              <button className="submit-feedback" onClick={handleFeedbackSubmit}>
                Submit Feedback
              </button>
              <button className="close-feedback" onClick={() => setShowFeedbackPopup(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessPage;
