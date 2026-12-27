import React, { useState, useEffect } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      try {
        // Get the navigation height to offset the scroll position
        const navHeight = document.querySelector('.navigation')?.offsetHeight || 80;
        const elementPosition = element.offsetTop - navHeight - 20; // 20px additional offset for better spacing
        
        // Ensure we don't scroll to negative positions
        const scrollPosition = Math.max(0, elementPosition);
        
        // Check if we're already at the target position (within 50px)
        const currentScroll = window.pageYOffset;
        if (Math.abs(currentScroll - scrollPosition) < 50) {
          return; // Already at target position
        }
        
        // Add a small delay to ensure smooth animation
        setTimeout(() => {
          try {
            window.scrollTo({
              top: scrollPosition,
              behavior: 'smooth'
            });
          } catch (error) {
            // Fallback for browsers that don't support smooth scrolling
            window.scrollTo(0, scrollPosition);
          }
        }, 100);
        
        setIsMobileMenuOpen(false);
      } catch (error) {
        // Fallback to simple scroll if there's an error
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    }
  };

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-content">
          <div className="nav-logo" onClick={() => scrollToSection('hero')}>
            <h2>Чернила</h2>
            <span>Chernila</span>
          </div>
          
          <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
            <a onClick={() => scrollToSection('portfolio')}>Portfolio</a>
            <a onClick={() => scrollToSection('artists')}>Artists</a>
            <a onClick={() => scrollToSection('booking')}>Book</a>
            <a onClick={() => scrollToSection('contact')}>Contact</a>
          </div>
          
          <div 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
