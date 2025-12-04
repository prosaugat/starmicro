// src/components/ProductsHeroSection.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ProductsHeroSection = ({ title, subtitle, heroGraphic: HeroGraphic, reverse = false }) => {
  const primaryGold = '#e6a600';
  const textDark = '#1f1f1f';
  const textBody = '#54595F';
  const location = useLocation();

  const breadcrumbItems = location.pathname
    .split("/")
    .filter(Boolean)
    .map((segment, index, arr) => {
      const path = "/" + arr.slice(0, index + 1).join("/");
      const label = segment.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
      return { label, path, active: index === arr.length - 1 };
    });

  return (
    <header className="products-hero-section py-4 py-md-5" style={{ background: 'linear-gradient(to bottom, #ffffff, #faf9f6)' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/" className="text-dark text-decoration-none">Home</Link>
            </li>
            {breadcrumbItems.map((item, idx) => (
              <li
                key={item.path}
                className={`breadcrumb-item${item.active ? ' active text-gold fw-bold' : ''}`}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.active ? (
                  item.label
                ) : (
                  <Link to={item.path} className="text-gold text-decoration-none">{item.label}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="row align-items-center g-4">
          <div className={`col-md-6 ${reverse ? 'order-md-2' : 'order-md-1'}`}>
            <h1 className="fw-bold position-relative d-inline-block mb-3" style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: textDark,
              lineHeight: 1.2
            }}>
              {title}
              <span style={{
                position: 'absolute',
                bottom: '5px',
                right: reverse ? 'auto' : '-10px',
                left: reverse ? '-10px' : 'auto',
                width: '50px',
                height: '4px',
                backgroundColor: primaryGold,
                borderRadius: '4px',
                zIndex: -1
              }}></span>
            </h1>
            <p className="fs-5 text-muted" style={{ maxWidth: '500px' }}>
              {subtitle}
            </p>
          </div>
          <div className={`col-md-6 ${reverse ? 'order-md-1' : 'order-md-2'} text-center mt-3 mt-md-0`}>
            {HeroGraphic ? (
              <div style={{ maxWidth: '350px', margin: '0 auto' }}>
                <HeroGraphic primaryGold={primaryGold} textDark={textDark} />
              </div>
            ) : (
              <div style={{
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ccc',
                border: '1px dashed #ddd',
                borderRadius: '8px'
              }}>
                [Graphic]
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default ProductsHeroSection;