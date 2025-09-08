import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import "./AdminDashboard.css";
import EditDoctor from "./EditDoctor"; // ✅ Import the EditDoctor component

const AdminDashboard = () => {
  const navigate = useNavigate(); // ✅ Hook for navigation
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Govindh Raj", specialization: "General Physician" },
    { id: 2, name: "Dr. Vasantha Kumar", specialization: "Gynecologist" },
    { id: 3, name: "Dr. Col Rajagopal A", specialization: "Dermatologist" },
    { id: 4, name: "Dr. Ramesh Kumar", specialization: "Neurologist" },
    { id: 5, name: "Dr. Mohan A T", specialization: "Gastroenterologist" },
    { id: 6, name: "Dr. Kathiravan", specialization: "Pediatrician" },
    { id: 7, name: "Dr. Jaya Kumar Reddy", specialization: "Pediatrician" },
    { id: 8, name: "Dr. Prashanth P S", specialization: "General Physician" },
    { id: 9, name: "Dr. Jagadeesh C", specialization: "General Physician" },
    { id: 10, name: "Dr. Jayashree Krishnan", specialization: "General Physician" },
    { id: 11, name: "Dr. Aditya Shah", specialization: "Gastroenterologist" },
    { id: 12, name: "Dr. Balasubramaniam S", specialization: "Neurologist" },
    { id: 13, name: "Dr. Muthu Subramaniam S", specialization: "Dermatologist" },
  ]);
  const [appointments, setAppointments] = useState([
    { doctorName: "Dr.Vasantha Kumar", date: "2025-02-30", status: "Upcoming" },
    { doctorName: "Dr. Govint Raj", date: "2025-02-28", status: "Cancelled" },
    { doctorName: "Dr. S.S. Samundi Sankari", date: "2025-02-26", status: "Completed" },
    { doctorName: "Dr. Jyothsna", date: "2025-02-25", status: "Completed" },
  ]);
  const [patients, setPatients] = useState([
    { id: 1, name: "Joe", age: 30, condition: "Flu", paymentStatus: "Paid", phone: "9035673246" },
    { id: 2, name: "Akash", age: 25, condition: "Diabetes", paymentStatus: "paid", phone: "9465836573" },
    { id: 3, name: "Jone", age: 40, condition: "Hypertension", paymentStatus: "Paid", phone: "9453287428" },
  ]);

  // 🟢 New states for editing
  const [editingDoctor, setEditingDoctor] = useState(null);

  // Remove doctor
  const handleRemoveDoctor = (id) => {
    const updatedDoctors = doctors.filter((doctor) => doctor.id !== id);
    setDoctors(updatedDoctors);
  };

  // Start editing doctor
  const handleEditDoctor = (id) => {
    const doctorToEdit = doctors.find((doc) => doc.id === id);
    setEditingDoctor(doctorToEdit);
  };

  // Save doctor changes
  const handleSaveDoctor = (updatedDoctor) => {
    const updatedDoctors = doctors.map((doc) =>
      doc.id === updatedDoctor.id ? updatedDoctor : doc
    );
    setDoctors(updatedDoctors);
    setEditingDoctor(null); // close form
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingDoctor(null);
  };

  // ✅ Logout function
  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/adminlogin"); // ✅ Redirect to AdminLogin page
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Welcome Admin</h2>
        <ul>
          <li className={activeSection === "Dashboard" ? "active" : ""} onClick={() => setActiveSection("Dashboard")}>
            Dashboard
          </li>
          <li className={activeSection === "PatientsList" ? "active" : ""} onClick={() => setActiveSection("PatientsList")}>
            All Patients
          </li>
          <li className={activeSection === "AddDoctor" ? "active" : ""} onClick={() => setActiveSection("AddDoctor")}>
            Add Doctor
          </li>
          <li className={activeSection === "DoctorsList" ? "active" : ""} onClick={() => setActiveSection("DoctorsList")}>
            Doctors List
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </header>

        {/* ✅ If editing, show EditDoctor form */}
        {editingDoctor && (
          <EditDoctor
            doctor={editingDoctor}
            onSave={handleSaveDoctor}
            onCancel={handleCancelEdit}
          />
        )}

        {/* Dashboard Section */}
        {activeSection === "Dashboard" && !editingDoctor && (
          <>
            <section className="stats">
              <div className="stat-box">
                <h3>{doctors.length}</h3>
                <p>Doctors</p>
              </div>
              <div className="stat-box">
                <h3>{appointments.length}</h3>
                <p>Appointments</p>
              </div>
              <div className="stat-box">
                <h3>{patients.length}</h3>
                <p>Patients</p>
              </div>
            </section>

            <section className="bookings">
              <h3>Latest Bookings</h3>
              <ul>
                {appointments.map((appointment, index) => (
                  <li key={index}>
                    <span>{appointment.doctorName}</span>
                    <span>{appointment.date}</span>
                    <span className={`status ${appointment.status.toLowerCase()}`}>{appointment.status}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* Patients List */}
        {activeSection === "PatientsList" && !editingDoctor && (
          <section className="patients-list">
            <h3>Patients List</h3>
            <table className="patients-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Condition</th>
                  <th>Payment Status</th>
                  <th>Phone No</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.id}>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.condition}</td>
                    <td>{patient.paymentStatus}</td>
                    <td>{patient.phone}</td>
                    <td><button className="details-btn">View Details</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Add Doctor */}
        {activeSection === "AddDoctor" && !editingDoctor && (
          <section className="add-doctor-form">
            <h3>Add Doctor</h3>
            <form className="doctor-form">
              <div className="form-group">
                <label>Doctor Name</label>
                <input type="text" placeholder="Enter full name" required />
              </div>

              <div className="form-group">
                <label>Age</label>
                <input type="number" placeholder="Enter age" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter email" required />
              </div>

              <div className="form-group">
                <label>Experience</label>
                <select required>
                  <option value="1 Year">1 Year</option>
                  <option value="2 Years">2 Years</option>
                  <option value="5+ Years">5+ Years</option>
                  <option value="10+ Years">10+ Years</option>
                </select>
              </div>

              <div className="form-group">
                <label>Specialization (Field)</label>
                <input type="text" placeholder="e.g., Cardiologist, Dentist" required />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea placeholder="Write about the doctor" required></textarea>
              </div>

              <div className="form-group">
                <label>Image(+)</label>
                <input type="file" required />
              </div>

              <button type="submit" className="submit-btn">Add Doctor</button>
            </form>
          </section>
        )}

        {/* Doctors List */}
        {activeSection === "DoctorsList" && !editingDoctor && (
          <section className="doctors-list">
            <h3>Doctors List</h3>
            <ul>
              {doctors.map((doctor) => (
                <li key={doctor.id} className="doctor-item">
                  <span>{doctor.name} - {doctor.specialization}</span>
                  <div className="doctor-actions">
                    <button className="edit-btn" onClick={() => handleEditDoctor(doctor.id)}>Edit</button>
                    <button className="remove-btn" onClick={() => handleRemoveDoctor(doctor.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
