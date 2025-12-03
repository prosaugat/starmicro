// src/pages/products/PropertyMicroInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO';
import ProductsHeroSection from '../../components/ProductsHeroSection';
import PropertyGraphic from '../../components/graphics/PropertyGraphic';
import ProductOptionsSection from '../../components/ProductOptionsSection';
import ProductOverviewSection from '../../components/ProductOverviewSection';



const PropertyMicroInsurance = () => {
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
  ]
  return (
    <div style={{ fontFamily: "'Satoshi', sans-serif", color: textDark, backgroundColor: white, marginTop: '50px' }}>
      <ProductsHeroSection
        title="Property Micro Insurance"
        subtitle="Comprehensive protection for homes, shops, and small enterprises"
        heroGraphic={PropertyGraphic}
      />

      <ProductOverviewSection
icon={(<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17H12V13.18M19,13.18V17H12V13.18M1,21H23V19H1M3,19H21V17H3" /></svg>)}
titleLine1="Protect Your"
titleLine2="Property"
paragraphs={[
"Your property represents years of hard work and investment. Our Property Micro Insurance safeguards homes, shops, and small enterprises from unforeseen events.",
"We offer flexible coverage tailored to your property type and location, helping you recover quickly when disaster strikes.",
]}
/>

      {/* Coverage Section */}

      <ProductOptionsSection
        title="Coverage"
        highlight="Includes"
        sectionType="coverage-section"
        options={options}
      />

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