import React from 'react';
import './Artists.css';

const Artists = ({ openModal, onArtistSelect }) => {
  const artists = [
    {
      id: 1,
      name: "Alexei Petrov",
      russianName: "Алексей Петров",
      specialty: "Traditional Russian & Neo-Traditional",
      experience: "12 years",
      description: "Master of traditional Russian tattoo art with a modern twist. Specializes in bold, colorful designs that honor our cultural heritage.",
      image: "/AlexeiPetrov.jpg",
      sampleWork: [
        {
          id: 1,
          title: "Russian Eagle",
          image: "/eagle.jpg"
        },
        {
          id: 2,
          title: "Traditional Rose",
          image: "/rose.jpg"
        }
      ]
    },
    {
      id: 2,
      name: "Maria Volkova",
      russianName: "Мария Волкова",
      specialty: "Minimalist &\nGeometric",
      experience: "8 years",
      description: "Contemporary artist focusing on clean lines and geometric patterns. Creates elegant, timeless designs that speak to modern aesthetics.",
      image: "/MariaVolkova.jpg",
      sampleWork: [
        {
          id: 3,
          title: "Geometric Wolf",
          image: "/wolf.jpg"
        },
        {
          id: 4,
          title: "Minimalist Tree",
          image: "/tree.jpg"
        }
      ]
    },
    {
      id: 3,
      name: "Dmitri Sokolov",
      russianName: "Дмитрий Соколов",
      specialty: "Japanese Irezumi & Blackwork",
      experience: "15 years",
      description: "Expert in traditional Japanese tattoo art and blackwork techniques. Known for intricate designs and attention to cultural authenticity.",
      image: "/DmitriSokolov.jpg",
      sampleWork: [
        {
          id: 5,
          title: "Japanese Dragon",
          image: "/dragon.jpg"
        },
        {
          id: 6,
          title: "Blackwork Pattern",
          image: "/blackwork.jpg"
        }
      ]
    }
  ];

  return (
    <section id="artists" className="artists">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Artists</h2>
          <p className="section-subtitle">
            Meet the master craftsmen behind every piece of art. Each artist brings unique expertise and cultural heritage to their work.
          </p>
        </div>

        <div className="artists-grid">
          {artists.map(artist => (
            <div key={artist.id} className="artist-card">
              <div className="artist-header">
                <div className="artist-image">
                  <img src={artist.image} alt={artist.name} />
                </div>
                <div className="artist-info">
                  <h3 className="artist-name">{artist.name}</h3>
                  <h4 className="artist-russian-name">{artist.russianName}</h4>
                  <p className="artist-specialty">{artist.specialty}</p>
                  <span className="artist-experience">{artist.experience} experience</span>
                </div>
              </div>
              
              <p className="artist-description">{artist.description}</p>
              
              <div className="artist-samples">
                <h5>Sample Work</h5>
                <div className="sample-grid">
                  {artist.sampleWork.map(work => (
                    <div 
                      key={work.id} 
                      className="sample-item"
                      onClick={() => openModal({
                        title: work.title,
                        image: work.image,
                        artist: artist.name
                      })}
                    >
                      <img src={work.image} alt={work.title} />
                      <div className="sample-overlay">
                        <span>View</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <button 
                className="btn btn-secondary"
                onClick={() => onArtistSelect(artist)}
              >
                Book with {artist.name.split(' ')[0]}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artists;