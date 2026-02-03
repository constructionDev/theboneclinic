import React from "react";
import "../styles/contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Contact Info */}
        <div className="contact-info">
          <h3>Contact Us</h3>
          <p><span className="info-label">📍</span> Raipur, Chhattisgarh</p>
          <p><span className="info-label">📞</span> +91 XXXXX XXXXX</p>
          <p><span className="info-label">✉️</span> info@boneclinic.com</p>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <h4>Send Us a Message</h4>
          <input type="text" placeholder="Name" required />
          <input type="text" placeholder="Phone" required />
          <textarea placeholder="Your Problem" rows="5" required></textarea>
          <button type="submit">Submit</button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
