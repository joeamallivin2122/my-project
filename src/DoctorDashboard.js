import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");

  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/doctor-login");
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleCancelAppointment = (patient) => {
    navigate("/cancel-appointment", { state: { patient } });
  };

  // Updated patient list with more details
  const patients = [
    { id: 1, name: "Randy", age: 28, date: "2025-04-10", time: "10:00 AM", status: "Booked" },
    { id: 2, name: "Harry", age: 35, date: "2025-04-10", time: "11:30 AM", status: "Completed" },
    { id: 3, name: "Jeff", age: 42, date: "2025-04-10", time: "1:00 PM", status: "Booked" },
    { id: 4, name: "Saravan", age: 30, date: "2025-04-10", time: "2:30 PM", status: "Booked" },
    { id: 5, name: "Sundaram", age: 50, date: "2025-04-10", time: "4:00 PM", status: "Booked" },
  ];

  return (
    <div className="doctor-dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Doctor Panel</h2>
        </div>
        <nav className="sidebar-menu">
          <button onClick={() => handleTabClick("Dashboard")}>Dashboard</button>
          <button onClick={() => handleTabClick("Appointments")}>Appointments</button>
          <button onClick={() => handleTabClick("Patients")}>Patients</button>
          <button onClick={() => handleTabClick("Settings")}>Settings</button>
        </nav>
      </aside>

      <div className="main-content">
        <header className="dashboard-header">
          <h2>Welcome, Doctor</h2>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </header>

        {activeTab === "Dashboard" && (
          <div className="dashboard-content">
            <div className="card">
              <h3>Completed Appointments</h3>
              <p>{patients.filter(p => p.status === "Completed").length}</p>
            </div>
            <div className="card">
              <h3>Total Patients</h3>
              <p>{patients.length}</p>
            </div>
            <div className="card">
              <h3>Upcoming Appointments</h3>
              <p>{patients.filter(p => p.status === "Booked").length}</p>
            </div>
          </div>
        )}

        {activeTab === "Appointments" && (
          <div className="appointments-section">
            <h2>Appointments</h2>
            {patients.length > 0 ? (
              <table className="appointments-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id} className={patient.status.toLowerCase()}>
                      <td>{patient.name}</td>
                      <td>{patient.age}</td>
                      <td>{patient.date}</td>
                      <td>{patient.time}</td>
                      <td>{patient.status}</td>
                      <td>
                        {patient.status === "Booked" && (
                          <button className="cancel-btn" onClick={() => handleCancelAppointment(patient)}>
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="no-appointments">No appointments available.</p>
            )}
          </div>
        )}

        {activeTab === "Patients" && (
          <div className="patients-section">
            <h2>Patients List</h2>
            {patients.length > 0 ? (
              <ul className="patients-list">
                {patients.map((patient) => (
                  <li key={patient.id}>
                    {patient.name} - Age: {patient.age} - Last Appointment: {patient.date}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-patients">No registered patients.</p>
            )}
          </div>
        )}

        {activeTab === "Settings" && (
          <div className="settings-section">
            <h2>Settings</h2>
            <label>Edit Profile</label>
            <input type="text" placeholder="Update Name" />
            <label>Edit Date</label>
            <input type="date" />
            <label>Edit Time</label>
            <input type="time" />
            <button>Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
