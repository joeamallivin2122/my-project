import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import "./PaymentPage.css";

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const doctor = queryParams.get("doctor") || "Unknown Doctor";
  const date = queryParams.get("date") || "Not Selected";
  const time = queryParams.get("time") || "Not Selected";
  const baseFee = Number(queryParams.get("fee")) || 0; // Get fee from URL
  const totalFee = baseFee + 700; // Adding 700 Rs. to the base fee
  const patientName = queryParams.get("patientName") || "Unknown";
  const email = queryParams.get("email") || "Unknown Email";

  console.log("Fee from URL:", baseFee);
  console.log("Final Fee (including 700 Rs.):", totalFee);

  const [selectedPayment, setSelectedPayment] = useState("");

  // ✅ Generate PDF Receipt
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text("Appointment Receipt", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.text(`Patient Name: ${patientName}`, 20, 40);
    doc.text(`Email: ${email}`, 20, 50);
    doc.text(`Doctor: ${doctor}`, 20, 60);
    doc.text(`Date & Time: ${date} | ${time}`, 20, 70);
    doc.text(`Fee Paid: ₹${totalFee}`, 20, 80);
    doc.text(`Payment Status: ✅ Successful`, 20, 90);
    doc.save("Appointment_Receipt.pdf");
  };

  // ✅ Handle Payment and Redirect
  const handlePayment = () => {
    alert("Payment successful! Generating receipt...");
    generatePDF();
    navigate("/success", {
      state: { doctor, date, time, totalFee, patientName, email },
    });
  };

  return (
    <div className="payment-container">
      <div className="payment-background"></div>

      <div className="payment-box">
        <h2 className="payment-title">🔒 Secure Payment</h2>

        <div className="payment-summary">
          <p><strong>Patient Name:</strong> {patientName}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Doctor:</strong> {doctor}</p>
          <p><strong>Date & Time:</strong> {date} | {time}</p>
          <p><strong>Total Fee:</strong> ₹{totalFee}</p>
        </div>

        <h3>Select Payment Method</h3>
        <div className="payment-methods">
          {/* ✅ UPI Button with Icon */}
          <button
            className={selectedPayment === "UPI" ? "selected upi-button" : "upi-button"}
            onClick={() => setSelectedPayment("UPI")}
          >
            <img src="/upi.jpg" alt="UPI Icon" className="payment-icon" /> UPI
          </button>

          {/* ✅ Credit/Debit Card Button */}
          <button
            className={selectedPayment === "Card" ? "selected" : ""}
            onClick={() => setSelectedPayment("Card")}
          >
            💳 Credit/Debit Card
          </button>

          {/* ✅ Net Banking Button */}
          <button
            className={selectedPayment === "NetBanking" ? "selected" : ""}
            onClick={() => setSelectedPayment("NetBanking")}
          >
            🏦 Net Banking
          </button>

          {/* ✅ Google Pay / PhonePe Button with Icon */}
          <button
            className={selectedPayment === "GPay" ? "selected gpay-button" : "gpay-button"}
            onClick={() => setSelectedPayment("GPay")}
          >
            <img src="/gpay.avif" alt="Google Pay / PhonePe Icon" className="payment-icon" /> Google Pay / PhonePe
          </button>
        </div>

        {selectedPayment && (
          <button className="pay-now" onClick={handlePayment}>
            Proceed to Pay
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
