// About.jsx
import React, { useState, useEffect } from 'react';
import '../styles/About.css';
import img from '../assets/portAftab.jpg';

function About() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div className={`about-wrapper ${darkMode ? 'dark' : ''}`}>
      <button className="dark-toggle" onClick={toggleDarkMode}>
        {darkMode ? '☀ Light' : '🌙 Dark'}
      </button>
      <h2 className='section-title'>About</h2>
      <p className='section-intro'>
        Hey there! I’m a full stack developer with a passion for creating clean, user-friendly interfaces.
        I’ve got hands-on experience with HTML, CSS, JavaScript, Bootstrap and ReactJS.
        Recently, I worked on real-time projects based on dental lab automation, which helped me sharpen my skills
        in developing practical solutions for real-world challenges.
      </p>

      <div className='about-main'>
        <div className='about-left'>
          <img src={img} alt="profile" />
        </div>
        <div className='about-right'>
          <h3>Full Stack Developer</h3>
          <p className='intro-text'>
            Hi, I’m Shaik.Aftab, a passionate Full stack Developer currently pursuing my B.Tech in Computer Science and
            Engineering. With a strong foundation in HTML, CSS, JavaScript, Bootstrap, and ReactJS, I thrive on
            creating, engaging and user-friendly interfaces.
          </p>
          <div className='info-grid'>
            <div className='info-item'><strong>Date of Birth:</strong> 13/01/2007</div>
            <div className='info-item'><strong>Website:</strong> Check here</div>
            <div className='info-item'><strong>Phone:</strong> +91 9550122824</div>
            <div className='info-item'><strong>City:</strong> Nellore</div>
            <div className='info-item'><strong>Age:</strong> 18</div>
            <div className='info-item'><strong>Degree:</strong> B.Tech Computer Science (AI-ML)</div>
            <div className='info-item'><strong>Email:</strong> aftabshaik178@gmail.com</div>
            <div className='info-item'><strong>Ready to work:</strong> YES</div>
          </div>
          <p className='final-text'>
            I’ve worked on real-time projects including dental lab automation, which honed my ability to develop
            practical solutions and enhance user experience. I’m always eager to learn and explore new technologies.
          </p><br />
          <a href="/resume.pdf" className="resume-btn" download>
            ⬇ Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
