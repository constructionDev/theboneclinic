import React, { useEffect, useRef } from "react";
import "../styles/services.css";
import { FaBone, FaHeartbeat, FaRunning, FaStethoscope, FaUserMd } from "react-icons/fa";

const services = [
  { title: "Fracture & Trauma Care", icon: <FaBone /> },
  { title: "Joint Pain Treatment", icon: <FaHeartbeat /> },
  { title: "Knee, Hip & Shoulder Problems", icon: <FaRunning /> },
  { title: "Arthritis Management", icon: <FaStethoscope /> },
  { title: "Sports Injury Treatment", icon: <FaRunning /> },
  { title: "Back & Spine Pain", icon: <FaBone /> },
  { title: "Bone Health Consultation", icon: <FaUserMd /> },
];

const Services = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // Animate only once
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of the card is visible
      }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <h2 className="section-title" id="services-title">
        Our Services
      </h2>

      <div className="service-grid">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="service-card"
            tabIndex={0}
            ref={(el) => (cardRefs.current[idx] = el)}
          >
            <div className="service-icon">{service.icon}</div>
            <div className="service-content">
              <h4>{service.title}</h4>
              <p>
                Expert treatment for <strong>{service.title.toLowerCase()}</strong> with modern techniques and compassionate care.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
