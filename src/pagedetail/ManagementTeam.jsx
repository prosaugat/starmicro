// ManagementTeam.js
import ceo from '../assets/images/management/CEO.jpg';
import dceo from '../assets/images/management/DCEO.jpg';
import gm from '../assets/images/management/GM.jpg';
import management from '../assets/images/teamPhotos/management.jpg';
import ImageCard from '../ui/ImageCard';
import TeamSlider from '../components/TeamSlider'; // Keep the import
import '../assets/css/slides.css';

// Add 'showSlider' prop, defaulting to true
const ManagementTeam = () => {
  const info = [
    {
      image: ceo,
      name: 'Mr. Bishwo Ram Timila',
      position: 'Chief Executive Officer (CEO)',
      appointmentDate: '21 Shrawan, 2080',
    },
    {
      image: dceo,
      name: 'Mr. Deependra Raj Gautam',
      position: 'Deputy Chief Executive Officer (DCEO)',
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
    <div className="container py-4" style={{marginTop:'90px'}}>
      {/* Hero Section */}
      <div className="hero-section position-relative mb-5" style={{height: '650px'}}>
        {/* Background Image with Opacity Filter */}
        <div 
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            backgroundImage: `url(${heroimage.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)', // Adds opacity effect
            zIndex: 0
          }}
        />
        
        {/* Text Content */}
        <div className="position-absolute top-50 start-0 w-100 text-center text-white" style={{transform: 'translateY(-50%)', zIndex: 1}}>
          <h1 className="hero-title fw-bold">{heroimage.name}</h1>
        </div>
      </div>

      {/* Management Team Section */}
      <h2 className="mb-4 text-center text-lg font-weight-bold">Meet Our Leadership Team</h2>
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
  );
};

export default ManagementTeam;