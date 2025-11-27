// src/components/HeroSection.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ProductsHeroSection = ({
  title,
  subtitle,
  heroGraphic: HeroGraphic,
  reverse = false
}) => {

  const primaryGold = '#e6a600';
  const textDark = '#1f1f1f';
  const textBody = '#54595F';

  const location = useLocation();
  const currentPath = location.pathname.split("/").filter(Boolean).join(" / ");

  return (
    <header className="products-hero-section" style={{
      padding: '50px 0 40px',
      background: 'linear-gradient(to bottom, #ffffff, #faf9f6)',
      overflow: 'hidden'
    }}>
      <div className="container" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>

        {/* ⭐ Breadcrumb Section */}
        <nav
          style={{
            fontSize: "0.9rem",
            marginBottom: "20px",
            color: textBody,
            fontWeight: 500,
          }}
        >
          <Link to="/" style={{ color: textDark, textDecoration: "none" }}>
            Home
          </Link>

          {location.pathname
            .split("/")
            .filter(Boolean)
            .map((segment, index, arr) => {
              const path = "/" + arr.slice(0, index + 1).join("/");

              // format label: convert "burglary-insurance" -> "Burglary Insurance"
              const label = segment
                .replace(/-/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase());

              return (
                <span key={path}>
                  <span style={{ margin: "0 8px", color: textDark }}>&gt;</span>

                  {index === arr.length - 1 ? (
                    // Last segment → NOT clickable
                    <span style={{ color: primaryGold }}>{label}</span>
                  ) : (
                    // Clickable segments
                    <Link
                      to={path}
                      style={{ color: primaryGold, textDecoration: "none" }}
                    >
                      {label}
                    </Link>
                  )}
                </span>
              );
            })}
        </nav>


        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '40px',
          alignItems: 'center',
          ...(reverse && { gridTemplateColumns: '1fr 1.2fr' })
        }}>
          {/* Text Column */}
          <div style={{
            textAlign: reverse ? 'right' : 'left',
            order: reverse ? 2 : 1
          }}>
            <h1 style={{
              fontSize: '3rem',
              lineHeight: 1.1,
              marginBottom: '12px',
              fontWeight: 700,
              position: 'relative',
              display: 'inline-block',
              color: textDark
            }}>
              {title}
              <span style={{
                content: '""',
                position: 'absolute',
                bottom: '5px',
                right: reverse ? 'auto' : '-10px',
                left: reverse ? '-10px' : 'auto',
                width: '60px',
                height: '5px',
                backgroundColor: primaryGold,
                borderRadius: '4px',
                zIndex: -1
              }}></span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: textBody,
              maxWidth: '500px',
              fontWeight: 500,
              margin: reverse ? '0 0 0 auto' : '0'
            }}>
              {subtitle}
            </p>
          </div>

          {/* Graphic Column */}
          <div style={{
            textAlign: 'center',
            order: reverse ? 1 : 2
          }}>
            {HeroGraphic ? (
              <HeroGraphic primaryGold={primaryGold} textDark={textDark} />
            ) : (
              <div style={{
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ccc'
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
