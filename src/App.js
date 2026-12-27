import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Artists from './components/Artists';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ImageModal from './components/ImageModal';
import './App.css';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const handleArtistSelect = (artist) => {
    setSelectedArtist(artist);
    // Scroll to booking section
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Navigation />
      <Hero />
      <Portfolio openModal={openModal} />
      <Artists openModal={openModal} onArtistSelect={handleArtistSelect} />
      <Booking selectedArtist={selectedArtist} />
      <Contact />
      <Footer />
      
      {isModalOpen && (
        <ImageModal 
          image={selectedImage} 
          onClose={closeModal} 
        />
      )}
    </div>
  );
}

export default App;
