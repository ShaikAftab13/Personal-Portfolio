import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';
import profileImg from '../assets/aftab.jpg';
import { Link } from 'react-router-dom';

export default function Home() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
useEffect(() => {
  if (!vantaEffect && window.VANTA && window.THREE && vantaRef.current) {
    const effect = window.VANTA.NET({
      el: vantaRef.current,
      mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x00fff7,             // neon cyan
backgroundColor: 0x0b0c2a,   // dark midnight blue

points: 10,
maxDistance: 20,
spacing: 15,

      });

    setVantaEffect(effect);
  }

  return () => {
    if (vantaEffect) vantaEffect.destroy();
  };
}, [vantaEffect]);
 return (
    <div ref={vantaRef} className="home-vanta">
      <div className="home-content">
        <div className="text-section">
          <h1>Hello, I'm <span className="highlight">AFTAB</span></h1>
          <h2>B.Tech Student From |Malla Reddy University Hyderabad(MRUH)</h2>
          <p>
            I build responsive and interactive web applications using
	modern frontend technologies.
            </p>
<Link to="/resume" className="resume-button">View Resume</Link>
        </div>
        <div className="image-section">
          <img src={profileImg} alt="Profile" width="10%" height="10%" />
        </div>
      </div>
    </div> );}