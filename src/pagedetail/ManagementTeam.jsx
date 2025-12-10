// src/pages/ManagementTeam.js

import ceo from '../assets/images/management/CEO.jpg';
import dceo from '../assets/images/management/DCEO.jpg';
import gm from '../assets/images/management/GM.jpg';
import management from '../assets/images/teamPhotos/management.jpg';
import ImageCard from '../components/common/card/ImageCard';

const ManagementTeam = () => {
  const info = [
    {
      image: ceo,
      name: 'Mr. Bishwo Ram Timila',
      position: 'Chief Executive Officer ',
      appointmentDate: '21 Shrawan, 2080',
    },
    {
      image: dceo,
      name: 'Mr. Deependra Raj Gautam',
      position: 'Deputy Chief Executive Officer ',
      appointmentDate: '1 Shrawan, 2080',
    },
    {
      image: gm,
      name: 'Ms. Kavita Sharma',
      position: 'General Manager',
      appointmentDate: '13 Kartik, 2080',
    }
  ];

  const heroimage = {
    name: "MANAGEMENT TEAM",
    image: management,
  };

  return (
    <>
      {/* Full Width Hero Section with responsive background positioning */}
      <div className="w-100 position-relative" style={{ height: '600px', overflow: 'hidden' }}>
        <div 
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            backgroundImage: `url(${heroimage.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top', // 👈 Key change: Focus on top of image to show faces
            filter: 'brightness(0.7)',
            zIndex: 0
          }}
        />
        
        <div className="position-absolute top-50 start-50 w-100 text-center text-white" style={{ transform: 'translate(-50%, -50%)', zIndex: 0 }}>
          <h1 className="hero-title fw-bold fs-h1" style={{ 
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}>
            {heroimage.name}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="container py-5 py-md-5">
        {/* Management Team Section */}
        <h2 className="mb-4 mb-md-5 text-center fs-h2">Meet Our Leadership Team</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
          {info.map((member, index) => (
            <div className="col d-flex justify-content-center" key={index}>
              <ImageCard
                image={member.image}
                name={member.name}
                position={member.position}
                appointmentDate={member.appointmentDate}
                bio={member.bio || ''}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ManagementTeam;