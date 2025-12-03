// src/pages/MotorInsurance.jsx (Example implementation)
import React from 'react';
import ProductsHeroSection from '../../components/ProductsHeroSection';
import ProductOptionsSection from '../../components/ProductOptionsSection';
import MotorGraphic from '../../components/graphics/MotorGraphic';
import ProductOverviewSection from '../../components/ProductOverviewSection';

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5z" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>
);

const CarIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M5 11L6.5 6.5H17.5L19 11M17.5 19A1.5 1.5 0 0 1 16 17.5A1.5 1.5 0 0 1 17.5 16A1.5 1.5 0 0 1 19 17.5A1.5 1.5 0 0 1 17.5 19M6.5 19A1.5 1.5 0 0 1 5 17.5A1.5 1.5 0 0 1 6.5 16A1.5 1.5 0 0 1 8 17.5A1.5 1.5 0 0 1 6.5 19M18.92 6C18.72 5.42 18.16 5 17.5 5H6.5C5.84 5 5.28 5.42 5.08 6L3 12V20C3 20.55 3.45 21 4 21H5C5.55 21 6 20.55 6 20V19H18V20C18 20.55 18.45 21 19 21H20C20.55 21 21 20.55 21 20V12L18.92 6Z" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M12 2L4 5V11C4 16.55 7.5 21.74 12 23C16.5 21.74 20 16.55 20 11V5L12 2M12 11.99H7V10.5H12V11.99M17 10.5H13.5V11.99H17V10.5Z" />
  </svg>
);

const BikeIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
    <path d="M5,20A3,3 0 0,0 8,23A3,3 0 0,0 11,20A3,3 0 0,0 8,17A3,3 0 0,0 5,20M15.24,7.66C14.2,6.62 12.89,6.03 11.5,6H11L12.6,7.6L11,13L13,15L15,17L19,13L15.24,7.66M19,17A3,3 0 0,0 16,20A3,3 0 0,0 19,23A3,3 0 0,0 22,20A3,3 0 0,0 19,17M11,17H13V22H11V17Z" />
  </svg>
);
const MotorInsurance = () => {
  const primaryGold = '#e6a600';
  const primaryGoldDim = 'rgba(230, 166, 0, 0.1)';
  const textDark = '#1f1f1f';
  const textBody = '#54595F';
  const textGray = '#999999';
  const bgDark = '#050505';
  const cardDark = '#111111';
  const white = '#ffffff';
  const options = [
    {
      icon: <TruckIcon />,
      title: 'Third-Party Commercial Vehicle Insurance',
      desc: 'Covers damages or injuries caused to a third party by commercial vehicles.',
      mandatory: true
    },
    {
      icon: <CarIcon />,
      title: 'Third-Party Private Vehicle Insurance',
      desc: 'Provides compensation for third-party property damage or bodily injury caused by privately owned vehicles.'
    },
    {
      icon: <HeartIcon />,
      title: 'Comprehensive Commercial Vehicle Insurance',
      desc: 'Full protection including own-vehicle damage, theft, fire, natural disasters, and third-party liabilities. Ideal for businesses.'
    },
    {
      icon: <LocationIcon />,
      title: 'Comprehensive Private Vehicle Insurance',
      desc: 'Complete coverage for private vehicles against accidents, theft, fire, floods, storms, landslides, and third-party damages.'
    },
    {
      icon: <BikeIcon />,
      title: 'Third-Party Motorcycle Insurance',
      desc: 'Provides protection against third-party damages or injuries caused by motorcycles, ensuring compliance with legal requirements.'
    }
  ];

  return (
    <div style={{ fontFamily: "'Satoshi', sans-serif", color: textDark, backgroundColor: white, marginTop: '50px' }}>
      <ProductsHeroSection
        title="Motor Insurance"
        subtitle="Protect your vehicle with comprehensive coverage options tailored to your needs"
        heroGraphic={MotorGraphic}

      />
      {/* Overview Section */}
      <ProductOverviewSection
        icon={(<ShieldIcon size={28} />)}
        bgColor="rgba(230,166,0,0.15)"
        titleLine1="Protect What"
        titleLine2="Moves You"
        paragraphs={[
          "Motor insurance protects you and your vehicle from financial losses due to accidents, theft, fire, or third-party liabilities.",
          "We offer flexible and affordable plans for private and commercial vehicles, ensuring a safe and secure driving experience.",
        ]}
      />

      <ProductOptionsSection
        title="Motor Insurance "
        highlight='Options'
        sectionType="ideal-section"
        options={options}
      />

      <section className="assurance-section" style={{
        padding: '60px 0',
        backgroundColor: 'white',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <p style={{
            fontSize: '1.4rem',
            fontWeight: 500,
            color: 'textDark',
            maxWidth: '700px',
            margin: '0 auto 30px',
            lineHeight: 1.5
          }}>
            Keep your valuables safe—because peace of mind is priceless.
          </p>
          <a
            href="#"
            style={{
              display: 'inline-block',
              backgroundColor: primaryGold,
              color: '#000',
              fontWeight: 700,
              padding: '14px 36px',
              borderRadius: '50px',
              textDecoration: 'none',
              fontSize: '1.1rem'
            }}
          >
            Get a Quote ➔
          </a>
        </div>
      </section>
    </div>
  );
};

export default MotorInsurance;