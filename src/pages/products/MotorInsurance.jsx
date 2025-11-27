// src/pages/products/MotorInsurance.jsx

import React from 'react';
import SEO from '../../components/SEO';
import ProductsHeroSection from '../../components/ProductsHeroSection';

// Inline SVG components for clarity and reuse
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

  const cardData = [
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
 const CarSvg = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxHeight: '300px' }}>
      {/* Soft blob background */}
      <path
        d="M50 150 Q80 50 200 80 Q350 120 430 110 Q470 200 420 230 Q250 280 120 240 Q40 210 50 150Z"
        fill="#fdf9ef"
      />

      {/* Motion lines */}
      <g stroke={primaryGold} strokeWidth="6" strokeLinecap="round">
        <line x1="80" y1="160" x2="120" y2="160" />
        <line x1="80" y1="180" x2="110" y2="180" />
      </g>

      {/* Car body */}
      <rect x="160" y="150" width="220" height="50" fill={primaryGold} rx="5" />

      {/* Car roof */}
      <polygon
        points="200,150 260,110 340,110 380,150"
        fill={textDark}
        opacity="0.8"
      />

      {/* Wheels */}
      <g fill={textDark}>
        <circle cx="220" cy="210" r="22" />
        <circle cx="220" cy="210" r="10" fill="white" />

        <circle cx="340" cy="210" r="22" />
        <circle cx="340" cy="210" r="10" fill="white" />
      </g>
    </svg>
  );
};


  return (
    <div className="page-product-detail" style={{ fontFamily: "'Satoshi', sans-serif", color: textDark, backgroundColor: white }}>
      <SEO
        title="Motor Micro Insurance"
        description="Affordable protection for your vehicle, your journey, and everyone on the road."
      />


      <ProductsHeroSection
        title=' Motor Micro Insurance'
        subtitle=' Affordable protection for your vehicle, your journey, and everyone on the road.'
        heroGraphic={CarSvg}
      />

      {/* Overview Section */}
      <section className="overview-section" style={{
        padding: '40px 0 60px',
        backgroundColor: white,
        borderBottom: '1px solid #f0f0f0'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '250px 1fr',
            gap: '40px',
            alignItems: 'flex-start'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '15px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: primaryGoldDim,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: primaryGold
              }}>
                <ShieldIcon />
              </div>
              <h2 style={{
                fontSize: '1.8rem',
                color: textDark,
                lineHeight: 1.2,
                fontWeight: 700
              }}>
                Protect What<br />Moves You
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                Motor insurance protects you and your vehicle from financial losses due to accidents, theft, fire, or third-party liabilities.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                At Star Micro Insurance, we offer flexible and affordable plans for both private and commercial vehicles—ensuring a safe and secure driving experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types Section - Dark */}
      <section className="types-section" style={{
        padding: '80px 0 100px',
        backgroundColor: bgDark,
        color: white,
        position: 'relative',
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <h2 className="section-title" style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '60px',
            fontWeight: 700
          }}>
            Motor Insurance <span style={{ color: primaryGold }}>Options</span>
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          }}>
            {cardData.map((card, idx) => (
              <div
                key={idx}
                className="policy-card"
                style={{
                  background: cardDark,
                  border: '1px solid #222',
                  borderRadius: '20px',
                  padding: '40px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-8px)';
                  e.target.style.borderColor = primaryGold;
                  e.target.style.background = '#161616';
                  e.target.style.boxShadow = '0 20px 50px rgba(0, 0, 0, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = '';
                  e.target.style.borderColor = '#222';
                  e.target.style.background = cardDark;
                  e.target.style.boxShadow = '';
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: primaryGold,
                  marginBottom: '25px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.3s ease'
                }}>
                  {card.icon}
                </div>
                <h3 style={{
                  fontSize: '1.3rem',
                  marginBottom: '15px',
                  lineHeight: 1.4,
                  color: white,
                  fontWeight: 700
                }}>
                  {card.title}
                </h3>
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: textGray,
                  flexGrow: 1
                }}>
                  {card.desc}
                </p>
                {card.mandatory && (
                  <span style={{
                    marginTop: '20px',
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontWeight: 800,
                    color: primaryGold,
                    border: `1px solid ${primaryGold}`,
                    padding: '6px 12px',
                    borderRadius: '50px',
                    backgroundColor: primaryGoldDim
                  }}>
                    Mandatory Policy
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="assurance-section" style={{
        padding: '80px 0',
        backgroundColor: white,
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <p style={{
              fontSize: '1.5rem',
              fontWeight: 500,
              color: textDark,
              marginBottom: '40px',
              lineHeight: 1.5
            }}>
              With Star Micro Insurance, you can drive with confidence—knowing that you, your vehicle, and others on the road are protected.
            </p>
            <a
              href="#"
              className="btn-gold"
              style={{
                display: 'inline-block',
                backgroundColor: primaryGold,
                color: '#000',
                fontWeight: 700,
                padding: '16px 40px',
                borderRadius: '50px',
                textDecoration: 'none',
                fontSize: '1.1rem',
                transition: 'transform 0.3s, box-shadow 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.target.style.transform = ''}
            >
              Get a Quote ➔
            </a>
          </div>
        </div>
      </section>


    </div>
  );
};

export default MotorInsurance;