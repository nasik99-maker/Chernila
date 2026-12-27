import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Чернила</h3>
            <p className="brand-subtitle">Chernila</p>
            <p className="brand-description">
              Where art meets skin. Premium Russian tattoo artistry that honors tradition 
              while embracing innovation.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📺</a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a onClick={() => scrollToSection('portfolio')}>Portfolio</a></li>
                <li><a onClick={() => scrollToSection('artists')}>Artists</a></li>
                <li><a onClick={() => scrollToSection('booking')}>Book Session</a></li>
                <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Custom Designs</li>
                <li>Traditional Russian</li>
                <li>Neo-Traditional</li>
                <li>Japanese Irezumi</li>
                <li>Minimalist</li>
                <li>Geometric</li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Studio Info</h4>
              <ul>
                <li>📍 Moscow, Russia</li>
                <li>📞 +7 (495) 123-45-67</li>
                <li>✉️ info@chernila.ru</li>
                <li>🕒 Mon-Fri: 10AM-8PM</li>
                <li>🕒 Sat: 11AM-7PM</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2024 Чернила (Chernila). All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Studio Policies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
