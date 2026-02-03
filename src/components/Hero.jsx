import React from "react";
import "../styles/hero.css";
import heroImg from "../images/hero.png";

const Hero = () => {
  return (
    <section
    id="home"
      className="hero"
      role="banner"
      aria-label="Expert Orthopaedic Care in Raipur"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Expert Orthopaedic Care in Raipur</h1>
          <p>Advanced treatment for bones, joints & fractures</p>

          <div className="hero-buttons">
            <button className="btn-primary" aria-label="Book an appointment">
              Book Appointment
            </button>
            <button className="btn-outline" aria-label="Call now">
              Call Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
