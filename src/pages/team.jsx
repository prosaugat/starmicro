// src/pages/Team.js
import React from 'react';
import team1 from '../assets/images/teamPhotos/anc.jpg';
import team2 from '../assets/images/teamPhotos/finance.jpg';
import team3 from '../assets/images/teamPhotos/management.jpg';
import team4 from '../assets/images/teamPhotos/marketing.jpg';
import team5 from '../assets/images/teamPhotos/opertaions.jpg';
import team6 from '../assets/images/teamPhotos/underwriting.jpg';
import './css/Team.css';
import HeroSection from '../components/HeroSection';

const Team = () => {
  const departments = [
    { title: 'Administration & Compliance', image: team1 },
    { title: 'Finance', image: team2 },
    { title: 'Management', image: team3 },
    { title: 'Marketing & Communications', image: team4 },
    { title: 'Operations', image: team5 },
    { title: 'Underwriting', image: team6 }
  ];

  return (
    <section className="team-gallery-section py-5">
      <HeroSection
        title='Our Department Teams'
        subtitle='Dedicated professionals driving innovation in microinsurance'
      />

      <div className="container">
        <div className="gallery-grid">
          {departments.map((dept, index) => (
            <div key={index} className="gallery-card">
              <div className="image-container">
                <img 
                  src={dept.image} 
                  alt={`${dept.title} Team`} 
                  className="team-photo"
                  loading="lazy"
                />
              </div>
              <div className="department-info">
                <h3 className="department-title">{dept.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <div className="star-divider mb-4">
            <i className="fas fa-star" style={{ color: '#e6a600' }}></i>
            <i className="fas fa-star" style={{ color: '#e6a600' }}></i>
            <i className="fas fa-star" style={{ color: '#e6a600' }}></i>
          </div>
          <blockquote className="brand-quote">
            "Our department teams work collaboratively to make insurance accessible to every household in Nepal, 
            combining specialized expertise with a shared commitment to community service"
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Team;