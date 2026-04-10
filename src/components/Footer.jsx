import React from "react";
import "../styles/footer.css";
import logo from "../images/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-about">
          <img src={logo} alt="The Bone Clinic" className="footer-logo" />
          <p>
            Providing expert orthopaedic care in Raipur with modern treatment facilities. 
            Trusted by patients for professional and compassionate care.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📍 Raipur, Chhattisgarh</p>
          <p>📞 +91 XXXXX XXXXX</p>
          <p>✉️ info@boneclinic.com</p>
        </div>



      </div>

      <div className="footer-bottom">
        &copy; 2026 The Bone Clinic, Raipur. All Rights Reserved.
         <br />
        {/* Developed by Naman Jain */}
      </div>
    </footer>
  );
};

export default Footer;
