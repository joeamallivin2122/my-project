import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css"; // ✅ Import CSS file

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ Dummy Admin Credentials (Replace with actual authentication)
    if (email === "joe123@gmail.com" && password === "joe123") {
      alert(`Login Successful!\n\nWelcome, Admin!`);
      navigate("/admin-dashboard"); // ✅ Redirect to Admin Dashboard
    } else {
      alert("Invalid Credentials! Please try again.");
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-background"></div> {/* ✅ Background Image with Blur */}
      <div className="admin-login-box">
        <h2>Admin Login</h2>
        <p>Sign in to manage your dashboard</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter admin email"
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

          <button type="submit" className="admin-login-button">Login</button>
        </form>

        {/* ✅ Doctor Login Option */}
        <p className="doctor-login-option">
          For Doctor login?{" "}
          <span onClick={() => navigate("/doctor-login")} className="doctor-login-link">
            Doctor Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
