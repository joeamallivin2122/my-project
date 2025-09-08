import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import DoctorsList from "./DoctorsList";
import About from "./About";
import Contact from "./Contact";
import Signup from "./Signup";
import UserLogin from "./UserLogin"; 
import DoctorProfile from "./DoctorProfile";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import BookAppointment from "./BookAppointment";
import DoctorDashboard from "./DoctorDashboard";
import DoctorLogin from "./DoctorLogin";
import UserDashboard from "./UserDashboard";
import PaymentPage from "./PaymentPage";
import SuccessPage from "./SuccessPage";
import CancelAppointment from "./CancelAppointment";  // Import the CancelAppointment component
import "./styles.css"; 
import "./index.css"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/doctors" element={<DoctorsList />} />
      <Route path="/doctor/:id" element={<DoctorProfile />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/user-login" element={<UserLogin />} />
      <Route path="/user-dashboard" element={<UserDashboard />} /> 
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/book-appointment/:id" element={<BookAppointment />} />
      <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
      <Route path="/doctor-login" element={<DoctorLogin />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/cancel-appointment" element={<CancelAppointment />} /> 
    </Routes>
  );
};

export default App;


