// src/pages/products/PropertyMicroInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO';
import ProductsHeroSection from '../../components/ProductsHeroSection';

const PropertySvg = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg
      viewBox="0 0 500 300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: '300px' }}
    >
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%">
          <stop offset="0%" stopColor="#fff9e6" />
          <stop offset="100%" stopColor="#faf9f6" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="500" height="300" rx="10" fill="url(#bgGrad)" />

      {/* Minimal House + Shield Icon */}
      <g transform="translate(150, 70)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">

        {/* Roof */}
        <path d="M20 100 L120 40 L220 100" stroke={primaryGold} />

        {/* House outline */}
        <rect x="50" y="100" width="140" height="100" rx="6" stroke={textDark} />

        {/* Door */}
        <rect x="110" y="140" width="30" height="60" rx="4" stroke={textDark} />

        {/* Shield outline (minimal) */}
        <g transform="translate(260, 20)">
          <path
            d="M40,0 
               C65,10 80,35 80,60 
               L80,100 
               C80,130 55,150 40,155 
               C25,150 0,130 0,100 
               L0,60 
               C0,35 15,10 40,0 Z"
            stroke={primaryGold}
          />

          {/* Simple checkmark */}
          <path d="M20,75 L35,90 L60,60" stroke={textDark} />
        </g>
      </g>
    </svg>
  );
};

const PropertyMicroInsurance = () => {
  const primaryGold = '#e6a600';
  const primaryGoldDim = 'rgba(230, 166, 0, 0.1)';
  const textDark = '#1f1f1f';
  const textBody = '#54595F';
  const textGray = '#999999';
  const bgDark = '#050505';
  const cardDark = '#111111';
  const white = '#ffffff';

  return (
    <div className="page-product-detail" style={{ fontFamily: "'Satoshi', sans-serif", color: textDark, backgroundColor: white }}>
      <SEO
        title="Property Micro Insurance"
        description="Safeguard your property with our comprehensive property micro insurance coverage."
      />

      <ProductsHeroSection
        title="Property Micro Insurance"
        subtitle="Comprehensive protection for homes, shops, and small enterprises"
        heroGraphic={PropertySvg}
      />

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
                backgroundColor: 'rgba(230, 166, 0, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: primaryGold
              }}>
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17H12V13.18M19,13.18V17H12V13.18M1,21H23V19H1M3,19H21V17H3" />
                </svg>
              </div>
              <h2 style={{
                fontSize: '1.8rem',
                color: textDark,
                lineHeight: 1.2,
                fontWeight: 700
              }}>
                Protect Your<br />Property
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                Your property represents years of hard work and investment. Our Property Micro Insurance safeguards homes, shops, and small enterprises from unforeseen events like fire, flood, earthquake, or burglary.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                We offer flexible coverage tailored to your property type and location, helping you recover quickly when disaster strikes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Section */}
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
            Coverage <span style={{ color: primaryGold }}>Includes</span>
          </h2>

           <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          }}>
            {[
              {
                title: "Fire & Allied Perils",
                desc: "Damage from fire, lightning, explosion, or related incidents.",
                icon: (
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12,3L17,9H7L12,3M12,21L7,15H17L12,21M12,3.5L7.5,9H16.5L12,3.5M12,20.5L16.5,15H7.5L12,20.5M12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14Z" />
                  </svg>
                )
              },
              {
                title: "Natural Disasters",
                desc: "Protection against floods, earthquakes, landslides, and storms.",
                icon: (
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12,2L13.09,8.26L19.43,9.38L14.43,13.64L16.18,20L12,16.5L7.82,20L9.57,13.64L4.57,9.38L10.91,8.26L12,2Z" />
                  </svg>
                )
              },
              {
                title: "Burglary & Theft",
                desc: "Loss or damage due to forced entry or malicious theft.",
                icon: (
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12,1L3,5V11C3,16.55 6.5,21.74 11,23C11.76,22.82 12.5,22.5 13,22.11V14.04C13,12.5 12.4,11 11,11H9V10A2,2 0 0,1 11,8H13A2,2 0 0,1 15,10V11H16C17.11,11 18,11.9 18,13V16H20V13C20,10.79 18.21,9 16,9H15V8C15,5.79 13.21,4 11,4C10.36,4 9.75,4.15 9.2,4.4L12,3M11,6.15C11.7,6.15 12.3,6.5 12.5,7.1C12.3,7.7 11.7,8.15 11,8.15C10.3,8.15 9.7,7.7 9.5,7.1C9.7,6.5 10.3,6.15 11,6.15Z" />
                  </svg>
                )
              },
              {
                title: "Accidental Damage",
                desc: "Unintentional damage to property from sudden events.",
                icon: (
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12,2C17.5,2 22,6.5 22,12C22,17.5 17.5,22 12,22C6.5,22 2,17.5 2,12C2,6.5 6.5,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" />
                  </svg>
                )
              }
            ].map((card, idx) => (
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="assurance-section" style={{
        padding: '60px 0',
        backgroundColor: white,
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <p style={{
            fontSize: '1.4rem',
            fontWeight: 500,
            color: textDark,
            maxWidth: '700px',
            margin: '0 auto 30px',
            lineHeight: 1.5
          }}>
            Protect what you've built, because every home and business deserves security.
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

export default PropertyMicroInsurance;