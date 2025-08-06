import React, { useState, useEffect } from "react";
import "../styles/Portfolio.css";
import project1 from "../assets/img1.jpg";
import project2 from "../assets/img2.jpg";
import project3 from "../assets/img3.jpg";
import project4 from "../assets/img4.jpg";
import project5 from "../assets/img5.jpg";
import project6 from "../assets/img6.jpg";

const projects = [
    { id: 1, title: "Placement Portal", image: project3, category: "TNPC" },
    { id: 2, title: "Recruiters Page", image: project4, category: "TNPC" },
    { id: 3, title: "Dental Lab UI", image: project1, category: "Dental Labs" },
    { id: 4, title: "Appointment Manager", image: project2, category: "App Design" },
    { id: 5, title: "Campus Map", image: project6, category: "TNPC" },
    { id: 6, title: "Tooth Catalogue", image: project5, category: "Dental Labs" },
];

const categories = ["All", "TNPC", "Dental Labs", "App Design"];

function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.body.classList.toggle("dark", darkMode);
    }, [darkMode]);

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    return (
        <div className="portfolio-page">
            <div className="portfolio-header">
                <h2 className="portfolio-heading">My Portfolio</h2>
                <button onClick={() => setDarkMode(!darkMode)} className="mode-toggle">
                    {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
                </button>
            </div>

            <p className="portfolio-subheading">
                Explore some of the projects I've worked on. Each one reflects creativity, problem-solving, and skills.
            </p>

            <div className="portfolio-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`filter-btn ${activeCategory === category ? "active" : ""}`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="portfolio-grid">
                {filteredProjects.map((project) => (
                    <div className="project-card" key={project.id}>
                        <img src={project.image} alt={project.title} />
                        <div className="project-info">
                            <h4>{project.title}</h4>
                            <span>{project.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Portfolio;
