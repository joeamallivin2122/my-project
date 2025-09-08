import React from "react";

const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p><strong>Phone:</strong> +1 234 567 890</p>
      <p><strong>Email:</strong> contact@hospital.com</p>
      <textarea className="message-box" placeholder="Type your message here..."></textarea>
      <button className="send-message">Send Message</button>
    </div>
  );
};

export default Contact;
