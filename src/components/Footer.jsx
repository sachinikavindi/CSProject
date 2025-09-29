import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top-line"></div>
      <div className="container">
        <div className="footer-content">
          {/* Logo Section */}
          <div className="footer-logo">
            <div className="logo-container">
              <div className="phone-icon">
                <div className="phone-outline"></div>
                <div className="pixels">
                  <div className="pixel pixel-1"></div>
                  <div className="pixel pixel-2"></div>
                  <div className="pixel pixel-3"></div>
                  <div className="pixel pixel-4"></div>
                  <div className="pixel pixel-5"></div>
                </div>
              </div>
              <div className="logo-text">
                <div className="mofo-text">MOFO</div>
                <div className="technologies-text">TECHNOLOGIES</div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-nav">
            <Link to="/privacy" className="nav-link">PRIVACY POLICY</Link>
            <Link to="/shipping" className="nav-link">SHIPPING</Link>
            <Link to="/track-order" className="nav-link">TRACK ORDER</Link>
            <Link to="/faq" className="nav-link">FAQS</Link>
          </div>

          {/* Copyright */}
          <div className="footer-copyright">
            <p>Mofo Technologies Copyright © 2024</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
