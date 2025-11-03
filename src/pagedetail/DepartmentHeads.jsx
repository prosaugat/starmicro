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

const DepartmentHeads = () => {
  const info = [
    {
      image: hr,
      name: 'Ms. Kavita Sharma',
      position: 'Head of Human Resources (HR), AML/CFT',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Ms. Kavita Sharma leads HR and Anti-Money Laundering (AML)/Combating the Financing of Terrorism (CFT) compliance at Star Micro Insurance. With over 10 years in financial services, she has built inclusive workplace policies and trained staff on regulatory standards mandated by the Nepal Insurance Authority. She plays a key role in embedding ethical culture and compliance across all operational levels, especially critical in Nepal’s growing microinsurance sector.'
    },
    {
      image: finance,
      name: 'Mr. Prabin Pandey',
      position: 'Head of Finance',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Prabin Pandey oversees financial strategy, reporting, and solvency management for Star Micro Insurance. A former auditor with Nepal’s cooperative insurance sector, he ensures strict adherence to NIA guidelines while optimizing premium collection and payout liquidity for low-income clients. His work enables the company to maintain financial sustainability while serving rural and marginalized communities across Nepal.'
    },
    {
      image: brand,
      name: 'Mr. Aman Bhatta',
      position: 'Head of Administration and Branding Strategy',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Aman Bhatta drives Star Micro Insurance’s brand identity and administrative excellence. He has spearheaded community awareness campaigns in over 20 districts, using local languages and culturally resonant messaging to demystify insurance for farmers and daily wage earners. His team also manages field office operations, ensuring efficient service delivery from headquarters to the last mile.'
    },
    {
      image: reinsurance,
      name: 'Mr. Dipu Bajracharya',
      position: 'Head of Reinsurance',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Dipu Bajracharya manages reinsurance partnerships that protect Star Micro Insurance against catastrophic risk—critical for product stability in Nepal’s climate-vulnerable regions. He negotiates treaties with national and international reinsurers to ensure affordability and scalability of microinsurance products, including flood and crop-loss coverage in the Terai and hills.'
    },
    {
      image: it,
      name: 'Mr. Suman Rai',
      position: 'Head of Information Technology (IT)',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Suman Rai leads digital innovation at Star Micro Insurance, developing mobile-first platforms that enable policy registration, premium payment, and claim filing via basic smartphones. His systems integrate with Nepal’s National ID and banking infrastructure, allowing seamless onboarding of unbanked clients. He champions cybersecurity and data privacy in line with Nepal’s evolving fintech regulations.'
    },
    {
      image: claim,
      name: 'Mr. Sandesh Ghimire',
      position: 'Head of Claim Department',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Sandesh Ghimire ensures fast, fair, and transparent claim settlements—a cornerstone of trust in microinsurance. Under his leadership, the department has reduced average claim processing time to under 72 hours using field agent verification and mobile documentation. He has trained over 100 community agents to support claimant families with empathy and efficiency, especially in post-disaster scenarios.'
    },
    {
      image: underwriting,
      name: 'Mr. Santosh Gharti',
      position: 'Head of Underwriting Department',
      appointmentDate: 'Sep 3, 2025',
      bio: 'Mr. Santosh Gharti designs risk assessment frameworks tailored to low-income clients who often lack formal documentation. Using alternative data—such as land size, livestock count, and mobile top-up history—he enables inclusive underwriting without compromising portfolio health. His models support Star Micro Insurance’s mission to cover informal workers, subsistence farmers, and female entrepreneurs across Nepal.'
    },
  ];

  return (
    <div className="container py-4">
      <div className="row g-4">
        {info.map((member, index) => (
          <div key={index} className="col-md-4">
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

export default DepartmentHeads;