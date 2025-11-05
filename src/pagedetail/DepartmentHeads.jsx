// DepartmentHeads.js
import React from 'react';
import hr from '../assets/images/hod/hr.jpg';
import finance from '../assets/images/hod/finance.jpg';
import brand from '../assets/images/hod/brand.jpg';
import reinsurance from '../assets/images/hod/reinsurance.jpg';
import underwriting from '../assets/images/hod/underwriting.jpg';
import it from '../assets/images/hod/it.jpg';
import claim from '../assets/images/hod/claim.jpg';
import ImageCard from '../ui/ImageCard';
import TeamSlider from '../components/TeamSlider'; // Keep the import

// Add 'showSlider' prop, defaulting to true
const DepartmentHeads = ({ showSlider = true }) => {
  const info = [
    {
      image: hr,
      name: 'Ms. Kavita Sharma',
      position: 'Head of Human Resources (HR), AML/CFT',
      appointmentDate: '13 Kartik, 2080',
    },
    {
      image: finance,
      name: 'Mr. Prabin Pandey',
      position: 'Head of Finance',
      appointmentDate: ' 11 Bhadra, 2080',
    },
    {
      image: brand,
      name: 'Mr. Aman Bhatta',
      position: 'Head of Administration and Branding Strategy',
      appointmentDate: '1 Shrawan, 2080',
    },
    {
      image: reinsurance,
      name: 'Mr. Dipu Bajracharya',
      position: 'Head of Reinsurance',
      appointmentDate: '2 Magh, 2080',
    },
     {
      image: underwriting,
      name: 'Mr. Santosh Gharti',
      position: 'Head of Underwriting Department',
      appointmentDate: '7 Ashoj, 2080',
    },
    {
      image: it,
      name: 'Mr. Suman Rai',
      position: 'Head of Information Technology (IT)',
      appointmentDate: '1 Kartik, 2080',
    },
    {
      image: claim,
      name: 'Mr. Sandesh Ghimire',
      position: 'Head of Claim Department',
      appointmentDate: '17 Bhadra, 2080',
    },
  ];

  return (
    <div className="container py-4">
      {/* Conditionally render the slider */}
      {showSlider && <TeamSlider />}
      <div className="row g-4">
         <h2 className="mb-4 text-center text-lg font-weight-bold">Meet Our Department Heads</h2>
        {info.map((member, index) => (
          <div key={index} className="col-md-4">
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

export default DepartmentHeads;