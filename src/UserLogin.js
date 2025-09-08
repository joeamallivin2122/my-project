import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserLogin.css";

const UserLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const TEMP_USER = {
    email: "user123@gmail.com",
    password: "password123",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Get stored user data from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // ✅ Check if user exists in localStorage OR use temporary credentials
    if (
      (storedUser && storedUser.email === formData.email && storedUser.password === formData.password) ||
      (formData.email === TEMP_USER.email && formData.password === TEMP_USER.password)
    ) {
      alert(`Login Successful!\n\nWelcome, ${formData.email}!`);

      // ✅ Save user session to localStorage
      localStorage.setItem("isAuthenticated", "true");

      // ✅ Redirect to User Dashboard
      navigate("/user-dashboard");
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-background"></div> {/* ✅ Background Image with Blur */}
      <div className="login-box">
        <h2>User Login</h2>
        <p>Sign in to access your dashboard</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-button">Login</button>
        </form>

        <p className="signup-link">
          Don't have an account?{" "}
          <button type="button" onClick={() => navigate("/signup")} className="signup-btn">
            Sign up here
          </button>
        </p>

        
      </div>
    </div>
  );
};

export default UserLogin;
