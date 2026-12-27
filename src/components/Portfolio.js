import React, { useState, useEffect } from 'react';
import './Portfolio.css';
import CustomDesignModal from './CustomDesignModal';

const Portfolio = ({ openModal }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredItems, setFilteredItems] = useState([]);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  // Sample portfolio data - in a real app, this would come from an API
  const portfolioItems = [
    {
      id: 1,
      title: "Russian Traditional",
      category: "traditional",
      style: "Traditional",
      size: "Medium",
      image: "/Russaintraditional.jpg",
      description: "Classic Russian traditional design with bold colors"
    },
    {
      id: 2,
      title: "Neo-Traditional Wolf",
      category: "neo-traditional",
      style: "Neo-Traditional",
      size: "Large",
      image: "/wolf.jpg",
      description: "Modern take on traditional wolf design"
    },
    {
      id: 3,
      title: "Minimalist Rose",
      category: "minimalist",
      style: "Minimalist",
      size: "Small",
      image: "/rose.jpg",
      description: "Simple, elegant rose design"
    },
    {
      id: 4,
      title: "Japanese Irezumi",
      category: "japanese",
      style: "Japanese",
      size: "Large",
      image: "/japaneseirezumi.jpg",
      description: "Traditional Japanese dragon design"
    },
    {
      id: 5,
      title: "Geometric Pattern",
      category: "geometric",
      style: "Geometric",
      size: "Medium",
      image: "/geometry.jpg",
      description: "Modern geometric pattern with clean lines"
    },
    {
      id: 6,
      title: "Watercolor Butterfly",
      category: "watercolor",
      style: "Watercolor",
      size: "Small",
      image: "/butterfly.jpg",
      description: "Soft watercolor butterfly design"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Styles' },
    { id: 'traditional', label: 'Traditional' },
    { id: 'neo-traditional', label: 'Neo-Traditional' },
    { id: 'minimalist', label: 'Minimalist' },
    { id: 'japanese', label: 'Japanese' },
    { id: 'geometric', label: 'Geometric' },
    { id: 'watercolor', label: 'Watercolor' }
  ];

  const handleFilter = (filterId) => {
    setActiveFilter(filterId);
    if (filterId === 'all') {
      setFilteredItems(portfolioItems);
    } else {
      const filtered = portfolioItems.filter(item => item.category === filterId);
      setFilteredItems(filtered);
    }
  };

  // Initialize filtered items
  useEffect(() => {
    setFilteredItems(portfolioItems);
  }, []);

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Portfolio Gallery</h2>
          <p className="section-subtitle">
            Explore our diverse collection of tattoo designs, from traditional Russian styles to contemporary innovations
          </p>
        </div>

        <div className="portfolio-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => handleFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className={`portfolio-grid ${activeFilter !== 'all' ? activeFilter + '-grid' : ''}`}>
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className={`portfolio-item portfolio-item-${item.category}`} 
              onClick={() => openModal(item)}
            >
              <div className="portfolio-image">
                <img src={item.image} alt={item.title} />
                <div className="portfolio-overlay">
                  <div className="portfolio-info">
                    <h3>{item.title}</h3>
                    <p>{item.style} • {item.size}</p>
                    <span className="view-details">Click to view</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-cta">
          <p>Don't see what you're looking for?</p>
          <button className="btn" onClick={() => setIsCustomModalOpen(true)}>Request Custom Design</button>
        </div>
      </div>
      
      <CustomDesignModal 
        isOpen={isCustomModalOpen} 
        onClose={() => setIsCustomModalOpen(false)} 
      />
    </section>
  );
};

export default Portfolio;
