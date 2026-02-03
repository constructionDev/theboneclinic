import React, { useState, useEffect } from "react";
import logo from "../images/logo.png";
import "../styles/navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on link click
  const handleLinkClick = () => {
    setOpen(false);
  };

  // Keyboard toggle for hamburger
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      setOpen(!open);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        {/* Logo - clickable and keyboard accessible */}
        <a href="#home" className="logo" aria-label="Go to homepage">
          <img src={logo} alt="The Bone Clinic Logo" />
          <span>The Bone Clinic</span>
        </a>

        {/* Navigation Links */}
        <ul id="primary-navigation" className={`nav-links ${open ? "active" : ""}`} role="menu">
          <li role="none">
            <a href="#home" onClick={handleLinkClick} role="menuitem" tabIndex={open ? 0 : -1}>
              Home
            </a>
          </li>
          <li role="none">
            <a href="#about" onClick={handleLinkClick} role="menuitem" tabIndex={open ? 0 : -1}>
              About
            </a>
          </li>
          <li role="none">
            <a href="#services" onClick={handleLinkClick} role="menuitem" tabIndex={open ? 0 : -1}>
              Services
            </a>
          </li>
          <li role="none">
            <a href="#gallery" onClick={handleLinkClick} role="menuitem" tabIndex={open ? 0 : -1}>
              Gallery
            </a>
          </li>
          <li role="none">
            <a href="#contact" onClick={handleLinkClick} role="menuitem" tabIndex={open ? 0 : -1}>
              Contact
            </a>
          </li>
        </ul>

        {/* Hamburger menu */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          onKeyDown={handleKeyDown}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
