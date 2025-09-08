import React, { useState } from "react";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "My Appointments":
        return (
          <section className="bookings">
            <h3>My Appointments</h3>
            <ul>
              <li>
                <span>Dr.Vasantha Kumar</span>
                <span>30 Feb -2025 Wednesday (11:30 AM)</span>
                <span className="status upcoming">Upcoming</span>
              </li>
              <li>
                <span>Dr. Jyothsna</span>
                <span>25 February 2025 Monday(10:00 AM)</span>
                <span className="status completed">Completed</span>
              </li>
            </ul>
          </section>
        );
      case "Cancelled Appointments":
        return (
          <section className="bookings">
            <h3>Cancelled Appointments</h3>
            <ul>
              <li>
                <span>Dr. Govint Raj</span>
                <span>28 February 2025 (1:30 PM)</span>
                <span className="status cancelled">Cancelled</span>
              </li>
            </ul>
          </section>
        );
      case "Edit Profile":
        return (
          <section className="edit-profile">
            <h3>Edit Profile</h3>
            <form>
              <label>Name:</label>
              <input type="text" placeholder="Your Name" />
              <label>Email:</label>
              <input type="email" placeholder="Your Email" />
              <label>Phone:</label>
              <input type="text" placeholder="Your Phone" />
              <button type="submit">Save Changes</button>
            </form>
          </section>
        );
      default:
        return (
          <section className="stats">
            <div className="stat-box">
              <h3>4</h3>
              <p>Completed Appointments</p>
            </div>
            <div className="stat-box">
              <h3>1</h3>
              <p>Upcoming Appointments</p>
            </div>
            <div className="stat-box">
              <h3>1</h3>
              <p>Cancelled Appointments</p>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="User-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Welcome Joe</h2>
        <ul>
          <li onClick={() => setActiveTab("Dashboard")} className={activeTab === "Dashboard" ? "active" : ""}>Dashboard</li>
          <li onClick={() => setActiveTab("My Appointments")} className={activeTab === "My Appointments" ? "active" : ""}>My Appointments</li>
          <li onClick={() => setActiveTab("Cancelled Appointments")} className={activeTab === "Cancelled Appointments" ? "active" : ""}>Cancelled Appointments</li>
          <li onClick={() => setActiveTab("Edit Profile")} className={activeTab === "Edit Profile" ? "active" : ""}>Edit Profile</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <button className="logout-btn">Logout</button>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default UserDashboard;
