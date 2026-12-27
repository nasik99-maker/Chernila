import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    
    // Reset form
    setContactForm({
      name: '', email: '', subject: '', message: ''
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Have questions? Want to discuss your design? We're here to help bring your vision to life.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h3>Studio Location</h3>
                <p>123 Tattoo Street<br />Moscow, Russia 123456</p>
                <p className="contact-note">Located in the heart of the city, easily accessible by public transport</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div className="contact-details">
                <h3>Studio Hours</h3>
                <p><strong>Monday - Friday:</strong> 10:00 AM - 8:00 PM</p>
                <p><strong>Saturday:</strong> 11:00 AM - 7:00 PM</p>
                <p><strong>Sunday:</strong> Closed</p>
                <p className="contact-note">Appointments available outside regular hours by special arrangement</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h3>Contact Methods</h3>
                <p><strong>Phone:</strong> +7 (495) 123-45-67</p>
                <p><strong>WhatsApp:</strong> +7 (916) 123-45-67</p>
                <p><strong>Email:</strong> info@chernila.ru</p>
                <p className="contact-note">We prefer WhatsApp for quick responses and design discussions</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🚇</div>
              <div className="contact-details">
                <h3>Getting Here</h3>
                <p><strong>Metro:</strong> Red Line, Tattoo Station (5 min walk)</p>
                <p><strong>Bus:</strong> Routes 123, 456, 789</p>
                <p><strong>Parking:</strong> Free street parking available</p>
                <p className="contact-note">Studio is wheelchair accessible</p>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a Message</h3>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={contactForm.message}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="Tell us about your tattoo idea, ask questions, or just say hello..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="social-links">
          <h3>Follow Our Work</h3>
          <div className="social-icons">
            <a href="https://www.instagram.com/" className="social-icon" target="_blank" rel="noopener">📷 Instagram</a>
            <a href="https://www.facebook.com/" className="social-icon" target="_blank" rel="noopener">📘 Facebook</a>
            <a href="https://twitter.com/" className="social-icon" target="_blank" rel="noopener">🐦 Twitter</a>
            <a href="https://www.youtube.com/" className="social-icon" target="_blank" rel="noopener">📺 YouTube</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
