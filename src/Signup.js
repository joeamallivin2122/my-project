import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Save User Data (You can replace this with an API call)
    localStorage.setItem("user", JSON.stringify(formData));

    alert(`Account Created Successfully!\n\nName: ${formData.fullName}\nEmail: ${formData.email}`);
    navigate("/user-login"); // ✅ Redirect to Login Page after signup
  };

  return (
    <div className="signup-container">
      <div className="signup-background"></div>
      <div className="signup-box">
        <h2>Create Account</h2>
        <p>Please sign up to book an appointment</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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

          <button type="submit" className="signup-button">Create Account</button>
        </form>

        <p className="login-link">
          Already have an account?{" "}
          <button type="button" onClick={() => navigate("/user-login")} className="login-btn">
            Login here
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
