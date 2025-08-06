import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import tab from '../assets/tab.jpeg';
import '../Styles/NavBar.css';

export default function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">
            {/* Logo */}
            <div className="navbar-logo">
                <img src={tab} alt="Portfolio-logo" />
                <span className="brand-name">AFTAB</span>
            </div>

            {/* Hamburger Icon */}
            <div className="menu-icon" onClick={toggleMenu}>
                <div className={menuOpen ? 'bar bar1 active' : 'bar bar1'}></div>
                <div className={menuOpen ? 'bar bar2 active' : 'bar bar2'}></div>
                <div className={menuOpen ? 'bar bar3 active' : 'bar bar3'}></div>
            </div>

            {/* Navigation Links */}
            <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                <li><Link to="/about" onClick={closeMenu}>About</Link></li>
                <li><Link to="/skills" onClick={closeMenu}>Skills</Link></li>
                <li><Link to="/resume" onClick={closeMenu}>Resume</Link></li>
                <li><Link to="/portfolio" onClick={closeMenu}>Portfolio</Link></li>
                <li><Link to="/certificates" onClick={closeMenu}>Certificates</Link></li>
                <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
            </ul>
        </nav>
    );
}