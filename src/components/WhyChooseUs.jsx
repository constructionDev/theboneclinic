import React, { useEffect, useRef } from "react";
import "../styles/whychoose.css";
import { FaUserMd, FaStethoscope, FaClinicMedical, FaHeartbeat } from "react-icons/fa";

const features = [
  { title: "Patient-Focused Care", icon: <FaUserMd /> },
  { title: "Modern Diagnosis Methods", icon: <FaStethoscope /> },
  { title: "Experienced Orthopaedic Consultation", icon: <FaHeartbeat /> },
  { title: "Clean & Comfortable Clinic Environment", icon: <FaClinicMedical /> }
];

const WhyChooseUs = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="why" id="why-choose-us" aria-labelledby="why-title">
      <h2 className="section-title" id="why-title">Why Choose Us</h2>

      <div className="why-grid">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="why-card"
            tabIndex={0}
            ref={(el) => (cardRefs.current[idx] = el)}
          >
            <div className="why-icon">{feature.icon}</div>
            <h4>{feature.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
