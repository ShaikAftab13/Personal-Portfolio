import React, { useEffect, useState } from "react";
import "../Styles/Certificates.css";
import cert1 from "../assets/Google.png";
import cert2 from "../assets/Microsoft.png";
import cert3 from "../assets/Amazon.png";
import cert4 from "../assets/Udemy.png";

const certificateData = [
  { id: 1, title: "AI Course", image: cert1 },
  { id: 2, title: "Frontend Bootcamp - Google", image: cert2 },
  { id: 3, title: "AWS Cloud Mastery", image: cert3 },
  { id: 4, title: "React Projects - Udemy", image: cert4 },
];

export default function Certificates() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <div className="certificates-container">
      <div className="certificates-header">
        <h2 className="certificates-title">Certificates</h2>
        <button className="theme-toggle" onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
      <p className="certificates-subtext">
        Below are my verified certifications from top companies and platforms.
      </p>
      <div className="certificates-grid">
        {certificateData.map((cert) => (
          <div key={cert.id} className="certificate-card">
            <img src={cert.image} alt={cert.title} />
            <h4>{cert.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
