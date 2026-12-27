import React, { useEffect } from 'react';
import './ImageModal.css';

const ImageModal = ({ image, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!image) return null;

  return (
    <div className="image-modal-overlay" onClick={handleBackdropClick}>
      <div className="image-modal">
        <button className="modal-close" onClick={onClose}>
          <span>×</span>
        </button>
        
        <div className="modal-content">
          <div className="modal-image">
            <img src={image.image} alt={image.title} />
          </div>
          
          <div className="modal-info">
            <h3>{image.title}</h3>
            {image.artist && (
              <p className="artist-name">by {image.artist}</p>
            )}
            {image.description && (
              <p className="image-description">{image.description}</p>
            )}
            {image.style && image.size && (
              <div className="image-details">
                <span className="detail-item">{image.style}</span>
                <span className="detail-item">{image.size}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="modal-navigation">
          <button className="nav-btn prev-btn">‹</button>
          <button className="nav-btn next-btn">›</button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
