// ManagementTeam.js
import React from 'react';
import ceo from '../assets/images/management/CEO.jpg';
import dceo from '../assets/images/management/DCEO.jpg';
import gm from '../assets/images/management/GM.jpg';
import ImageCard from '../ui/ImageCard';

const ManagementTeam = () => {
  const info = [
    {
      image: ceo,
      name: 'Mr. Bishwo Ram Timila',
      position: 'Chief Executive Officer (CEO)',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Bishwo Ram Timila is a visionary leader with over 18 years of experience in insurance, financial inclusion, and rural development in Nepal. As CEO of Star Micro Insurance, he drives the company’s mission to expand affordable, accessible insurance products to underserved communities. He previously served as Head of Operations at a leading cooperative insurance provider and played a key role in designing Nepal’s first index-based crop insurance pilot. Mr. Timila holds a Master’s in Development Economics and is a strong advocate for leveraging technology to bridge the insurance gap in remote regions.'
    },
    {
      image: dceo,
      name: 'Mr. Deependra Raj Gautam',
      position: 'Deputy Chief Executive Officer (DCEO)',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Deependra Raj Gautam brings 15+ years of expertise in microinsurance product development, regulatory compliance, and distribution strategy. As DCEO of Star Micro Insurance, he oversees product innovation, agent network expansion, and partnerships with cooperatives, MFIs, and digital platforms across Nepal. He has led the successful rollout of weather-indexed livestock and health microinsurance schemes in Karnali and Sudurpaschim provinces. His work aligns with Nepal’s National Financial Inclusion Strategy, and he frequently collaborates with the Nepal Insurance Authority to shape inclusive insurance policies.'
    },
    {
      image: gm,
      name: 'Ms. Kavita Sharma',
      position: 'General Manager',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Ms. Kavita Sharma is a dynamic insurance professional with a decade of experience in operations, customer experience, and claims management in Nepal’s microinsurance space. As General Manager of Star Micro Insurance, she ensures seamless service delivery, fraud prevention, and rapid claims settlement—critical for building trust among low-income policyholders. She pioneered the company’s mobile-based claims verification system, reducing processing time by 60%. Ms. Sharma is passionate about gender-inclusive insurance and has led outreach programs to enroll women farmers in life and asset protection schemes.'
    }
  ];

  return (
    <div className="container py-4">
      <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
        {info.map((member, index) => (
          <div className="col" key={index}>
            <ImageCard
              image={member.image}
              name={member.name}
              position={member.position}
              appointmentDate={member.appointmentDate}
              bio={member.bio}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagementTeam;