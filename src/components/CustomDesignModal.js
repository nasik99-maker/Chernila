import React, { useState, useEffect } from 'react';
import './CustomDesignModal.css';

const CustomDesignModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    style: '',
    size: '',
    placement: '',
    description: '',
    budget: '',
    timeline: '',
    referenceImage: null
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('Please upload a valid image file (JPEG, PNG, GIF, or WebP)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        referenceImage: file
      }));
    }
  };

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      referenceImage: null
    }));
    // Reset the file input
    const fileInput = document.getElementById('referenceImage');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Custom design request:', formData);
    alert('Thank you for your request! We will contact you within 24 hours.');
    onClose();
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      style: '',
      size: '',
      placement: '',
      description: '',
      budget: '',
      timeline: '',
      referenceImage: null
    });
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="custom-modal-overlay" onClick={handleBackdropClick}>
      <div className="custom-modal">
        <button className="modal-close" onClick={onClose}>
          <span>×</span>
        </button>
        
        <div className="modal-header">
          <h2>Request Custom Design</h2>
          <p>Tell us about your vision and we'll create something unique for you</p>
        </div>

        <form className="custom-form" onSubmit={handleSubmit}>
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

          <div className="form-row">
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
            <div className="form-group">
              <label htmlFor="style">Preferred Style</label>
              <select
                id="style"
                name="style"
                value={formData.style}
                onChange={handleInputChange}
              >
                <option value="">Select a style</option>
                <option value="traditional">Traditional</option>
                <option value="neo-traditional">Neo-Traditional</option>
                <option value="minimalist">Minimalist</option>
                <option value="japanese">Japanese</option>
                <option value="geometric">Geometric</option>
                <option value="watercolor">Watercolor</option>
                <option value="realistic">Realistic</option>
                <option value="blackwork">Blackwork</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="size">Size</label>
              <select
                id="size"
                name="size"
                value={formData.size}
                onChange={handleInputChange}
              >
                <option value="">Select size</option>
                <option value="small">Small (2-4 inches)</option>
                <option value="medium">Medium (4-8 inches)</option>
                <option value="large">Large (8+ inches)</option>
                <option value="sleeve">Sleeve</option>
                <option value="back-piece">Back Piece</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="placement">Body Placement</label>
              <input
                type="text"
                id="placement"
                name="placement"
                value={formData.placement}
                onChange={handleInputChange}
                placeholder="e.g., arm, back, leg"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="budget">Budget Range</label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
              >
                <option value="">Select budget</option>
                <option value="under-200">Under $200</option>
                <option value="200-500">$200 - $500</option>
                <option value="500-1000">$500 - $1000</option>
                <option value="1000-2000">$1000 - $2000</option>
                <option value="2000+">$2000+</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="timeline">Timeline</label>
              <select
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
              >
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-month">Within 1 month</option>
                <option value="2-3-months">2-3 months</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Design Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Describe your tattoo idea, inspiration, colors, symbols, or any specific elements you want included..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="referenceImage">Reference Image (Optional)</label>
            <div className="file-upload-container">
              <input
                type="file"
                id="referenceImage"
                name="referenceImage"
                accept="image/*"
                onChange={handleFileChange}
                className="file-input"
              />
              <label htmlFor="referenceImage" className="file-upload-label">
                <span className="upload-icon">📷</span>
                <span className="upload-text">
                  {formData.referenceImage ? 'Change Image' : 'Upload Reference Image'}
                </span>
                <span className="upload-hint">JPEG, PNG, GIF, WebP (Max 5MB)</span>
              </label>
              
              {formData.referenceImage && (
                <div className="image-preview">
                  <div className="preview-container">
                    <img 
                      src={URL.createObjectURL(formData.referenceImage)} 
                      alt="Reference preview" 
                      className="preview-image"
                    />
                    <button 
                      type="button" 
                      className="remove-image-btn"
                      onClick={removeImage}
                    >
                      ×
                    </button>
                  </div>
                  <p className="file-name">{formData.referenceImage.name}</p>
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomDesignModal;
