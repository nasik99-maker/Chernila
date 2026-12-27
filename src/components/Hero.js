import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="russian-text">Чернила</span>
              <span className="english-text">Chernila</span>
            </h1>
            <p className="hero-subtitle">
              Where Art Meets Skin. Premium Russian Tattoo Artistry
            </p>
            <p className="hero-description">
              Discover the finest collection of tattoo designs, crafted by master artists 
              who blend traditional Russian aesthetics with contemporary innovation.
            </p>
            
            <div className="hero-buttons">
              <button 
                className="btn"
                onClick={() => scrollToSection('portfolio')}
              >
                View Portfolio
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('booking')}
              >
                Book Appointment
              </button>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Designs</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Clients</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
