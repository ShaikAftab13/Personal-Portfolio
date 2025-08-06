import React from "react";
import "../Styles/Footer.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
// https://github.com/venkateshganisetti
// https://linkedin.com/in/venkatesh-ganisetti-992b4227b
const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-icons">
        <a href="https://github.com/ShaikAftab13" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/shaik-aftab/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <FaTwitter />
        </a>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram />
        </a>
      </div>

      <p className="footer-text">
        © {new Date().getFullYear()} All Rights Reserved | Made with <span className="heart">❤</span> by <strong>Sk.Aftab</strong>
      </p>
    </footer>
  );
};

export default Footer;
