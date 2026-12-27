import React, { useState, useEffect } from 'react';
import './Booking.css';

const Booking = ({ selectedArtist }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    artist: '',
    date: '',
    time: '',
    style: '',
    size: '',
    placement: '',
    description: '',
    consultation: false
  });

  const [availableDates] = useState([
    '2024-01-15', '2024-01-16', '2024-01-17', '2024-01-18', '2024-01-19',
    '2024-01-22', '2024-01-23', '2024-01-24', '2024-01-25', '2024-01-26'
  ]);

  const [availableTimes] = useState([
    '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ]);

  const artists = [
    { id: 'alexei', name: 'Alexei Petrov', specialty: 'Traditional Russian & Neo-Traditional' },
    { id: 'maria', name: 'Maria Volkova', specialty: 'Minimalist & Geometric' },
    { id: 'dmitri', name: 'Dmitri Sokolov', specialty: 'Japanese Irezumi & Blackwork' }
  ];

  // Create a mapping from artist name to artist ID
  const artistNameToId = {
    'Alexei Petrov': 'alexei',
    'Maria Volkova': 'maria',
    'Dmitri Sokolov': 'dmitri'
  };

  const styles = [
    'Traditional Russian', 'Neo-Traditional', 'Minimalist', 'Japanese', 'Geometric', 'Watercolor', 'Blackwork', 'Custom Design'
  ];

  const sizes = ['Small (1-2 hours)', 'Medium (3-4 hours)', 'Large (5-6 hours)', 'Full Session (7+ hours)'];
  const placements = ['Arm', 'Leg', 'Back', 'Chest', 'Shoulder', 'Forearm', 'Calf', 'Other'];

  // Update form data when selectedArtist changes
  useEffect(() => {
    if (selectedArtist) {
      const artistId = artistNameToId[selectedArtist.name];
      if (artistId) {
        setFormData(prev => ({
          ...prev,
          artist: artistId
        }));
      }
    }
  }, [selectedArtist]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking request! We will contact you within 24 hours to confirm your appointment.');
    
    // Reset form
    setFormData({
      name: '', email: '', phone: '', artist: '', date: '', time: '',
      style: '', size: '', placement: '', description: '', consultation: false
    });
  };

  return (
    <section id="booking" className="booking">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Book Your Session</h2>
          <p className="section-subtitle">
            Ready to bring your vision to life? Book a consultation or appointment with our master artists.
          </p>
        </div>

        <div className="booking-content">
          <div className="booking-info">
            <h3>What to Expect</h3>
            <ul>
              <li>Free initial consultation</li>
              <li>Custom design creation</li>
              <li>Professional sterile environment</li>
              <li>Aftercare instructions</li>
              <li>Follow-up support</li>
            </ul>
            
            <div className="booking-note">
              <h4>Important Notes</h4>
              <p>• Consultation appointments are free and take 30 minutes</p>
              <p>• Please arrive 15 minutes before your scheduled time</p>
              <p>• Bring reference images and ideas to your consultation</p>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h4>Personal Information</h4>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-section">
              <h4>Appointment Details</h4>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="artist">Preferred Artist</label>
                  <select
                    id="artist"
                    name="artist"
                    value={formData.artist}
                    onChange={handleInputChange}
                  >
                    <option value="">Select an artist</option>
                    {artists.map(artist => (
                      <option key={artist.id} value={artist.id}>
                        {artist.name} - {artist.specialty}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="date">Preferred Date *</label>
                  <select
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a date</option>
                    {availableDates.map(date => (
                      <option key={date} value={date}>
                        {new Date(date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="time">Preferred Time *</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a time</option>
                  {availableTimes.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-section">
              <h4>Tattoo Details</h4>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="style">Style Preference</label>
                  <select
                    id="style"
                    name="style"
                    value={formData.style}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a style</option>
                    {styles.map(style => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="size">Estimated Size</label>
                  <select
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleInputChange}
                  >
                    <option value="">Select size</option>
                    {sizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="placement">Placement</label>
                <select
                  id="placement"
                  name="placement"
                  value={formData.placement}
                  onChange={handleInputChange}
                >
                  <option value="">Select placement</option>
                  {placements.map(placement => (
                    <option key={placement} value={placement}>{placement}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="description">Design Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Describe your design idea, include any reference images you have in mind..."
                />
              </div>
            </div>

            <div className="form-section">
              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="consultation"
                    checked={formData.consultation}
                    onChange={handleInputChange}
                  />
                  <span className="checkmark"></span>
                  I'd like to schedule a consultation first
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-submit">
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;
