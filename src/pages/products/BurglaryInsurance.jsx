// src/pages/products/BurglaryInsurance.jsx
import SEO from '../../components/SEO';
import ProductsHeroSection from '../../components/ProductsHeroSection';

const BurglarySvg = ({ primaryGold = '#e6a600', textDark = '#1f1f1f' }) => {
  return (
    <svg
      viewBox="0 0 500 300"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: '300px' }}
    >
      {/* Soft background blob */}
      <path
        d="M40 160 Q60 60 200 80 Q350 120 450 100 Q480 200 420 240 Q250 290 120 250 Q30 220 40 160Z"
        fill="#fdf9ef"
      />

      {/* Thief head */}
      <circle cx="240" cy="120" r="35" fill={textDark} />

      {/* Eye mask */}
      <rect
        x="215"
        y="115"
        width="50"
        height="12"
        rx="6"
        fill={primaryGold}
        opacity="0.9"
      />
      <circle cx="230" cy="121" r="4" fill="white" />
      <circle cx="250" cy="121" r="4" fill="white" />

      {/* Body */}
      <rect
        x="215"
        y="155"
        width="50"
        height="55"
        rx="8"
        fill={textDark}
        opacity="0.9"
      />

      {/* Bag (symbol of theft) */}
      <path
        d="M310 165
           Q340 165 350 185
           Q360 205 340 215
           Q320 225 300 210
           Q290 200 300 180
           Q305 170 310 165Z"
        fill={primaryGold}
      />

      {/* Strap */}
      <path
        d="M260 145 L310 170"
        stroke={textDark}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Small motion lines to show sneaking */}
      <g stroke={primaryGold} strokeWidth="6" strokeLinecap="round">
        <line x1="170" y1="165" x2="195" y2="165" />
        <line x1="170" y1="185" x2="190" y2="185" />
      </g>
    </svg>
  );
};


const BurglaryInsurance = () => {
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
        title="Burglary Insurance"
        description="Secure your business or home with our burglary insurance coverage."
      />

      <ProductsHeroSection
        title="Burglary Insurance"
        subtitle="Protect your assets against theft and unauthorized entry"
         heroGraphic={BurglarySvg}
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
                  <path d="M12,1L3,5V11C3,16.55 6.5,21.74 11,23C11.76,22.82 12.5,22.5 13,22.11V14.04C13,12.5 12.4,11 11,11H9V10A2,2 0 0,1 11,8H13A2,2 0 0,1 15,10V11H16C17.11,11 18,11.9 18,13V16H20V13C20,10.79 18.21,9 16,9H15V8C15,5.79 13.21,4 11,4C10.36,4 9.75,4.15 9.2,4.4L12,3M11,6.15C11.7,6.15 12.3,6.5 12.5,7.1C12.3,7.7 11.7,8.15 11,8.15C10.3,8.15 9.7,7.7 9.5,7.1C9.7,6.5 10.3,6.15 11,6.15Z" />
                </svg>
              </div>
              <h2 style={{
                fontSize: '1.8rem',
                color: textDark,
                lineHeight: 1.2,
                fontWeight: 700
              }}>
                Secure Your<br />Assets
              </h2>
            </div>
            <div>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                Unexpected theft or burglary can cause not only financial loss but also emotional distress.
              </p>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '15px', color: textBody }}>
                Our Burglary Insurance provides compensation for the loss or damage of property and goods due to burglary or housebreaking. This coverage ensures peace of mind for business owners and households by securing their assets against such incidents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For */}
      {/* Ideal For as Cards */}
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
      Ideal <span style={{ color: primaryGold }}>For</span>
    </h2>

    <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          }}>
      {[
        {
          title: "Retail Shops",
          desc: "Protect inventory, cash registers, and display goods from break-ins.",
          icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M21,11.5C21,16.75 12,22 12,22C12,22 3,16.75 3,11.5C3,9.5 3.75,7.69 5.25,6.31C6.75,4.93 8.78,4 11,4C13.22,4 15.25,4.93 16.75,6.31C18.25,7.69 19,9.5 19,11.5H21M12,5C10.9,5 10,5.9 10,7C10,8.1 10.9,9 12,9S14,8.1 14,7C14,5.9 13.1,5 12,5Z" />
            </svg>
          )
        },
        {
          title: "Warehouses",
          desc: "Secure stored goods and high-value inventory against theft.",
          icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M2,21V7L12,2L22,7V21H2M4,19H9V17H4V19M4,15H9V13H4V15M11,19H14V17H11V19M11,15H14V13H11V15M15,19H20V17H15V19M15,15H20V13H15V15M4,11H9V9H4V11M11,11H14V9H11V11M15,11H20V9H15V11M12,8.5L4.5,12.69L12,17L19.5,12.69L12,8.5Z" />
            </svg>
          )
        },
        {
          title: "Offices",
          desc: "Cover electronics, documents, and office equipment from burglary.",
          icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.68 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" />
            </svg>
          )
        },
        {
          title: "Homes & Apartments",
          desc: "Safeguard personal belongings, jewelry, and electronics.",
          icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z" />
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

export default BurglaryInsurance;