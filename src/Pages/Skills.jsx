import React, { useState, useEffect } from 'react';
import '../styles/Skills.css';

const skillsData = [
    { name: "HTML", Percentage: "89" },
    { name: "JavaScript", Percentage: "70" },
    { name: "Java", Percentage: "40" },
    { name: "CSS", Percentage: "70" },
    { name: "C++", Percentage: "40" },
    { name: "Canva", Percentage: "95" },
];

function Skills() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    }, [darkMode]);

    return (
        <div className="skills-wrapper">
            <button
                className="toggle-btn"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
            </button>

            <div className="skills-container">
                <h2 className="skills-title">My Skills</h2>
                <p className="skills-intro">
                    Below are the technologies and tools I'm proficient in,
                    along with an estimate of my confidence in each.
                </p>
                <div className="skills-list">
                    {skillsData.map((skill, index) => (
                        <div className="skill-item" key={index}>
                            <div className="skill-header">
                                <span>{skill.name}</span>
                                <span>{skill.Percentage}%</span>
                            </div>
                            <div className="skill-bar">
                                <div
                                    className="skill-fill"
                                    style={{ width: `${skill.Percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Skills;
