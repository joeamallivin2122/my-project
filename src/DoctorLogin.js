import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorLogin.css"; // ✅ Import separate CSS file

const DoctorLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Dummy Doctor Credentials (Replace with actual authentication)
    if (email === "doctor123@gmail.com" && password === "doctor123") {
      alert(`Doctor Login Successful!\n\nWelcome, Doctor!`);
      navigate("/doctor-dashboard"); // ✅ Redirect to Doctor Dashboard
    } else {
      alert("Invalid Credentials! Please try again.");
    }
  };

  return (
    <div className="doctor-login-container">
      <div className="doctor-login-background"></div> {/* ✅ Background Blur Effect */}
      <div className="doctor-login-box">
        <h2>Doctor Login</h2>
        <p>Sign in to access your dashboard</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter doctor email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="doctor-login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default DoctorLogin;
