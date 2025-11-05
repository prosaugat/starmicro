// BoardOfDirectors.js
import React from 'react';
import prajuni from '../assets/images/75.jpg';
import shreya from '../assets/images/76.jpg';
import sita from '../assets/images/77.jpg';
import anoj from '../assets/images/78.jpg';
import ImageCard from '../ui/ImageCard';
import TeamSlider from '../components/TeamSlider'; // Keep the import

// Add 'showSlider' prop, defaulting to true
const BoardOfDirectors = ({ showSlider = true }) => {
  const directors = [
    {
      image: prajuni,
      name: 'Ms. Prajuni Bajracharya',
      position: 'Chairwoman',
      appointmentDate: '2023-08-30',
      bio: 'Ms. Prajuni Bajracharya, Chairman of Star Micro Insurance, is a seasoned business leader with over a decade of experience in government contracting and supply services. As Director of Perun Enterprises Pvt. Ltd., she has successfully led projects for Nepal Electricity Authority, Nepal Army, and Police Forces. Her strengths include strategic planning, project management, stakeholder relations, and financial compliance.'
    },
    {
      image: shreya,
      name: 'Ms. Shreya Rungta',
      position: 'Director',
      appointmentDate: '2023-08-30',
      bio: 'Ms. Shreya Rungta serves as the Managing Director of Jagdamba Synthetics (P) Ltd. since March 2018, where she has successfully led growth and innovation in the synthetics industry. As a Board Member of Star Micro Insurance, she brings expertise in strategic planning, team leadership, and stakeholder management, contributing to the company’s positive and progressive work culture.'
    },
    {
      image: sita,
      name: 'Mr. Sita Prasad Pokharel',
      position: 'Director',
      appointmentDate: '2023-08-30',
      bio: 'Mr. Pokharel is a distinguished legal expert with extensive experience in Nepal’s administrative and judicial systems. He has served as a Legal Officer in various government ministries, contributed to the implementation of the VAT system in Nepal, and worked as a Chief Returning Officer and District Judge. His vast legal and regulatory expertise strengthens the company’s compliance and governance framework.'
    },
    {
      image: anoj,
      name: 'Mr. Anoj Karmacharya',
      position: 'Independent Director',
      appointmentDate: '2023-08-30',
      bio: 'Mr. Karmacharya is an accomplished engineer and management professional. He served as Senior Engineer at ICICI-CIAS JV (2004–2009) and as Managing Director of Civil Informatics and Solutions Pvt. Ltd. during the same period. Since 2009, he has worked as a Freelance Consultant, specializing in engineering, project management, and infrastructure solutions. As an Independent Director of Star Micro Insurance, he ensures transparency, balanced decision-making, and adherence to ethical standards.'
    },
  ];

  const chairman = directors[0];
  const otherDirectors = directors.slice(1);

  return (
    <div className="container py-5">
      {/* Conditionally render the slider */}
      {showSlider && <TeamSlider />}
      <h2 className="mb-5 text-center fw-bold">Meet Our Board of Directors</h2>

      {/* Chairman: Full-width, Centered */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-4 col-md-6 col-12">
          <ImageCard
            image={chairman.image}
            name={chairman.name}
            position={chairman.position}
            appointmentDate={chairman.appointmentDate}
            bio={chairman.bio}
          />
        </div>
      </div>

      {/* Other Directors: 3 in a row */}
      <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
        {otherDirectors.map((member, index) => (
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

export default BoardOfDirectors;