import React, { useEffect, useRef } from "react";
import ortho1 from "../images/ortho1.png";
import ortho2 from "../images/ortho2.png";
import ortho3 from "../images/ortho3.png";


import video1 from "../images/video1.mp4";
import video2 from "../images/video2.mp4";
import video3 from "../images/video3.mp4";

import "../styles/gallery.css";

const images = [
  { src: ortho1, label: "Orthopaedic Procedure" },
  { src: ortho2, label: "Surgical Equipment" },
  { src: ortho3, label: "Post-Operative Care" },
];

const videos = [
  { src: video1, label: "Knee Replacement Procedure" },
  { src: video2, label: "Physiotherapy Session" },
  { src: video3, label: "Patient Recovery Walkthrough" },
];

const Gallery = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="gallery" id="gallery">
      <h3 className="section-title">Our Medical Gallery</h3>

      <div className="gallery-grid">
        {/* Images */}
        {images.map((item, idx) => (
          <div
            key={`img-${idx}`}
            className="gallery-item"
            ref={(el) => (cardRefs.current[idx] = el)}
          >
            <div className="media-wrapper">
              <img src={item.src} alt={item.label} loading="lazy" />
            </div>
            <div className="gallery-caption">{item.label}</div>
          </div>
        ))}

        {/* Videos */}
        {videos.map((item, idx) => (
          <div
            key={`vid-${idx}`}
            className="gallery-item"
            ref={(el) => (cardRefs.current[images.length + idx] = el)}
          >
            <div className="media-wrapper video-wrapper">
              <video controls preload="metadata" poster="">
                <source src={item.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="play-icon">▶</div>
            </div>
            <div className="gallery-caption">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
