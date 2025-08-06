import React, { useState, useEffect } from 'react';
import "../Styles/Resume.css";

function Resume() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.body.classList.toggle('dark-mode', darkMode);
    }, [darkMode]);

    return (
        <div className="resume-wrapper">
            <div className="top-buttons">
                <button onClick={() => setDarkMode(!darkMode)} className="mode-toggle">
                    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                </button>

                <a href="/resume.pdf" download className="download-btn">
                    📄 Download Resume
                </a>
            </div>

            <div className="resume-page">
                <h1 className="name">Shaik Aftab</h1>
                <p className="location">Nellore, Andhra Pradesh</p>
                <p className="contact">
                    +91 9550122824 | aftabshaik178@gmail.com |
                    <a href="portfolio url" target="_blank" rel="noreferrer">PortFolio</a> |
                    <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_google-one-tap-submit" target="_blank" rel="noreferrer">LinkedIn</a>
                </p>

                <section>
                    <h2>Objective</h2>
                    <p>A dedicated computer science engineering graduate with a strong passion for designing, implementing, and securing websites from scammers.</p>
                </section>

                <section>
                    <h2>Education</h2>
                    <ul>
                        <li><strong>B.Tech - AIML</strong> | MRUH | 2024-2028 | CGPA: 9.68</li>
                        <li><strong>Intermediate</strong> | NARAYANA Junior College | 2022-2024 | CGPA: 9.78 or 978/1000</li>
                        <li><strong>SSC</strong> | Vijaya Krishna High School | 2021-2022 | CGPA: 9.3 or 566 marks</li>
                    </ul>
                </section>

                <section>
                    <h2>Technical Skills</h2>
                    <ul>
                        <li><strong>Languages:</strong> C++, JAVA, MySQL, JavaScript</li>
                        <li><strong>Frameworks & Tech:</strong> HTML, CSS, Bootstrap, React JS</li>
                        <li><strong>Tools:</strong> Git, VS Code, Canva</li>
                        <li><strong>Others:</strong> DBMS, Communication, Leadership, Teamwork</li>
                    </ul>
                </section>

                <section>
                    <h2>Project 1</h2>
                    <div className='project'>
                        <h3>Real-Time E-Commerce Website</h3>
                        <p>🤐 Role: Frontend Developer | May 2025 - May 2025</p>
                        <ul>
                            <li>Developed a web app E-commerce</li>
                            <li><strong>Tech Stack:</strong> HTML, CSS, JS</li>
                        </ul>
                    </div>
                </section>

                <section>
                    <h2>Project 2</h2>
                    <div className='project'>
                        <h3>Real-Time ID Generator</h3>
                        <p>🤐 Role: Frontend Developer | JULY 2025 - July 2025</p>
                        <ul>
                            <li>Developed a web app to generate ID Card Based on Client / User details.</li>
                            <li><strong>Tech Stack:</strong> HTML, CSS, JS</li>
                        </ul>
                    </div>
                </section>

                <section>
                    <h2>Research Projects</h2>
                    <ul>
                        <li><strong>Expense Tracker App:</strong> Gmail Integration, Regex processing, Node.js backend, React frontend.</li>
                    </ul>
                </section>

                <section>
                    <h2>Certifications & Workshops</h2>
                    <ul>
                        <li>Generative AI for Programming - MRUH Workshop</li>
                        <li>Generative AI for Programming - MRUH Workshop</li>
                        <li>Generative AI for Programming - MRUH Workshop</li>
                        <li>Generative AI for Programming - MRUH Workshop</li>
                    </ul>
                </section>

                <section>
                    <h2>Extra Curricular Activities</h2>
                    <ul>
                        <li><strong>Placement Cell Student Coordinator:</strong> Managed for 2 years</li>
                        <li><strong>Class Representative:</strong> Bridged communication between faculty and students</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}

export default Resume;
