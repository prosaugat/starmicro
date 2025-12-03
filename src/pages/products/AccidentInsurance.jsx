// src/pages/products/AccidentInsurance.jsx
import React from 'react';
import SEO from '../../components/SEO';
import ProductsHeroSection from '../../components/ProductsHeroSection';
import AccidentGraphic from '../../components/graphics/AccidentGraphic';
import ProductOptionsSection from '../../components/ProductOptionsSection';
import ProductOverviewSection from '../../components/ProductOverviewSection';



const AccidentInsurance = () => {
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
      title: "Accidental Death Cover",
      desc: "Financial support for your family in the tragic event of accidental death.",
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M12,1L3,5V11C3,16.55 6.5,21.74 11,23C11.76,22.82 12.5,22.5 13,22.11V14.04C13,12.5 12.4,11 11,11H9V10A2,2 0 0,1 11,8H13A2,2 0 0,1 15,10V11H16C17.11,11 18,11.9 18,13V16H20V13C20,10.79 18.21,9 16,9H15V8C15,5.79 13.21,4 11,4C10.36,4 9.75,4.15 9.2,4.4L12,3M11,6.15C11.7,6.15 12.3,6.5 12.5,7.1C12.3,7.7 11.7,8.15 11,8.15C10.3,8.15 9.7,7.7 9.5,7.1C9.7,6.5 10.3,6.15 11,6.15Z" />
        </svg>
      )
    },
    {
      title: "Disability Protection",
      desc: "Coverage for permanent or partial disability resulting from an accident.",
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" />
        </svg>
      )
    },
    {
      title: "Medical Reimbursement",
      desc: "Optional coverage for treatment costs after an accident.",
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M12,17C10.34,17 9,15.66 9,14C9,12.34 10.34,11 12,11C13.66,11 15,12.34 15,14C15,15.66 13.66,17 12,17M14.5,9C14,9 13.5,8.84 13.1,8.59L11.5,9.66L10,8.5L11.5,7.5C11.34,7.17 11.5,6.83 11.8,6.59C12.2,6.24 12.7,6 13.2,6C14,6 14.6,6.6 14.6,7.4C14.6,8.2 14.5,9 14.5,9Z" />
        </svg>
      )
    },
    {
      title: "Income Support",
      desc: "Weekly payouts during recovery to cover lost wages.",
      icon: (
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M21,10H3V12H21V10M21,6H3V8H21V6M3,16H15V14H3V16M15,13V18L20.5,15.5L15,13Z" />
        </svg>
      )
    }
  ]
  return (
    <div style={{ fontFamily: "'Satoshi', sans-serif", color: textDark, backgroundColor: white, marginTop: '50px' }}>

      <ProductsHeroSection
        title="Accidental Insurance"
        subtitle="Comprehensive protection for you and your family when accidents happen"
        heroGraphic={AccidentGraphic}
      />

      <ProductOverviewSection
        icon={(<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z" /></svg>)}
        titleLine1="Care for You"
        titleLine2="& Your Family"
        paragraphs={[
      "Accidents can happen at any time, and the financial impact can be severe.",
      "Our Personal and Group Accident Insurance provides coverage against accidental death, permanent disability, or temporary loss of income due to an accident.",
      ]}
/>
      <ProductOptionsSection
        title="Key "
        highlight='Benefits'
        sectionType="benefits-section"
        options={options}
      />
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
            We stand by you and your family when you need it the most.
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

export default AccidentInsurance;