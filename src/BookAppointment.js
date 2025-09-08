import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./BookAppointment.css";

const BookAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  // ✅ Extract Doctor Details from URL
  const doctor = queryParams.get("doctor") || "Doctor Not Specified";
  const date = queryParams.get("date") || "Date Not Selected";
  const time = queryParams.get("time") || "Time Not Selected";
  const fee = queryParams.get("fee") || "0";

  // ✅ Update Page Title Dynamically
  useEffect(() => {
    document.title = `Book Appointment - ${doctor}`;
  }, [doctor]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "Male",
    phone: "",
    dob: "",
    address: "",
    city: "",
    region: "",
    postalCode: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ✅ Redirect to Payment Page with Appointment Details
    navigate(
      `/payment?doctor=${doctor}&date=${date}&time=${time}&fee=${fee}&patientName=${formData.firstName}&email=${formData.email}`
    );
  };

  return (
    <div className="booking-container">
      {/* ✅ Blurred Background */}
      <div className="booking-background"></div>

      <div className="booking-box">
        <h2 className="booking-title">📅 Book Your Appointment</h2>

        {/* ✅ Doctor Details */}
        <div className="doctor-summary">
          <p><strong>Doctor:</strong> {doctor}</p>
          <p><strong>Date & Time:</strong> {date} | {time}</p>
          <p><strong>Consultation Fee:</strong> ₹{fee}</p>
        </div>

        {/* ✅ Appointment Form (Two Equal Boxes) */}
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-row">
            {/* Left Box */}
            <div className="form-column">
              <div className="form-group">
                <label>First Name*</label>
                <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Gender*</label>
                <select name="gender" onChange={handleChange} required>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Phone*</label>
                <input type="text" name="phone" placeholder="Enter Phone Number" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Email*</label>
                <input type="email" name="email" placeholder="Enter Email" onChange={handleChange} required />
              </div>
            </div>

            {/* Right Box */}
            <div className="form-column">
              <div className="form-group">
                <label>Last Name*</label>
                <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Date of Birth*</label>
                <input type="date" name="dob" onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" placeholder="Street Address" onChange={handleChange} />
                <input type="text" name="city" placeholder="City" onChange={handleChange} />
                <input type="text" name="region" placeholder="Region" onChange={handleChange} />
                <input type="text" name="postalCode" placeholder="Postal Code" onChange={handleChange} />
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn">Proceed to Payment</button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
