import React, { useEffect, useRef, useState } from "react";
import "../styles/about.css";
import doctor from "../images/doctor.png";

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.3, // trigger when 30% of section is visible
      }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className={`about-container ${isVisible ? "show" : ""}`}>
        
        {/* Doctor Image */}
        <div className="about-image">
          <img
            src={doctor}
            alt="Dr. Praveen Agrawal, Orthopaedic Specialist"
          />
        </div>

        {/* About Content */}
        <div className="about-content">
          <h2 id="about-title">Dr. Praveen Agrawal</h2>
          <h3 className="subtitle">
            Senior Orthopaedic Specialist & Consultant
          </h3>

          <p className="qualification">
            MBBS, MS (Orthopaedics), Fellowship in Joint Replacement Surgery
          </p>

          <p>
            Dr. Praveen Agrawal is a highly experienced Orthopaedic Specialist,
            renowned for his expertise in joint replacement and trauma surgery.
            With over 15 years of dedicated practice, he has helped thousands of
            patients restore mobility and improve their quality of life.
          </p>

          <p>
            He currently serves as the Chief Orthopaedic Consultant at The Bone
            Clinic, leading a team committed to advanced diagnostics and
            personalized treatment plans.
          </p>

          <p>
            Recognized for his patient-centered approach and surgical precision,
            Dr. Agrawal combines modern techniques with compassionate care,
            ensuring excellent outcomes and fast recovery.
          </p>

          <button
            className="btn-primary"
            type="button"
            aria-label="Book appointment with Dr. Praveen Agrawal"
          >
            Book Appointment
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
