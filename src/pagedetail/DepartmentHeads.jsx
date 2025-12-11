// src/pages/DepartmentHeads.js

import React from 'react';
import hr from '../assets/images/hod/hr.jpg';
import finance from '../assets/images/hod/finance.jpg';
import brand from '../assets/images/hod/brand.jpg';
import reinsurance from '../assets/images/hod/reinsurance.jpg';
import underwriting from '../assets/images/hod/underwriting.jpg';
import it from '../assets/images/hod/it.jpg';
import claim from '../assets/images/hod/claim.jpg';
import marketing from '../assets/images/hod/marketing.jpg';
import ImageCard from '../components/common/card/ImageCard';
import hod from '../assets/images/hod/hod.jpg';

const DepartmentHeads = () => {
  const info = [
    {
      image: hr,
      name: 'Ms. Kavita Sharma',
      position: 'Head of Human Resources (HR),Compliance, AML/CFT',
      appointmentDate: '13 Kartik, 2080',
    },
    {
      image: finance,
      name: 'Mr. Prabin Pandey',
      position: 'Head of Finance and Investment Unit',
      appointmentDate: '11 Bhadra, 2080',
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
      appointmentDate: '1 Kartik, 2081',
    },
    {
      image: claim,
      name: 'Mr. Sandesh Ghimire',
      position: 'Head of Claim Department',
      appointmentDate: '17 Bhadra, 2081',
    },
    {
      image: marketing,
      name: 'Mr. Jitendra Singh Thapa',
      position: 'Head of Marketing Department',
      appointmentDate: '4 Mangsir, 2080',
    },
  ];

  const heroimage = {
    name: "DEPARTMENT TEAM",
    image: hod,
  };

  return (
    <>
      {/* Hero Section - Full Width */}
      <div className="hero-section position-relative" style={{ height: '450px', overflow: 'hidden' }}>
        <div 
          className="position-absolute top-0 start-0 w-100 h-100 department-hero-bg"
          style={{
            backgroundImage: `url(${heroimage.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%', // Default: Desktop view
            filter: 'brightness(0.7)',
            zIndex: 0
          }}
        />
        
        <div className="position-absolute top-50 start-0 w-100 text-center text-white" style={{ transform: 'translateY(-50%)', zIndex: 0 }}>
          <h1 className="hero-title fw-bold fs-h1" style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}>
            {heroimage.name}
          </h1>
        </div>
      </div>

      {/* Content Section - Inside Container */}
      <div className="container py-5 py-md-5">
        <h2 className="mb-4 mb-md-5 text-center fs-h2">Meet Our Department Heads</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
          {info.map((member, index) => (
            <div key={index} className="col d-flex justify-content-center">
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

export default DepartmentHeads;