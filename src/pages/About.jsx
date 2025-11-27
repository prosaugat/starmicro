import React from 'react';
import '../styles/pages/About.css'

const About = () => {
  const values = [
    {
      letter: 'S',
      icon: '🌱',
      title: 'Sustainable',
      description:
        'We design long-term solutions that support Nepal’s financial resilience and inclusive growth.',
    },
    {
      letter: 'T',
      icon: '🛡️',
      title: 'Trustworthy',
      description:
        'Integrity, transparency, and accountability guide every interaction with our customers.',
    },
    {
      letter: 'A',
      icon: '💰',
      title: 'Affordable',
      description:
        'Premiums are tailored for low-income households and small businesses, making insurance accessible.',
    },
    {
      letter: 'R',
      icon: '🤝',
      title: 'Reliable',
      description:
        'Fast, fair, and dependable claim settlements build lasting trust in every community we serve.',
    },
  ];
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero position-relative text-white d-flex align-items-center justify-content-center overflow-hidden">
        {/* Background overlay */}
        <div className="map-overlay position-absolute top-0 start-0 w-100 h-100"></div>

        {/* Glow Dots */}
        <div className="glow-dot d1"></div>
        <div className="glow-dot d2"></div>
        <div className="glow-dot d3"></div>
        <div className="glow-dot d4"></div>

        {/* Connecting Lines */}
        <div className="connect-line l1"></div>
        <div className="connect-line l2"></div>

        <div className="about-content text-center position-relative z-2 px-3">
          <h1 className="about-title display-2 fw-black mb-4">
            Expanding Financial Security to Every Corner of Nepal
          </h1>
          <p className="about-subtitle fs-5 text-light">
            Protecting lives and properties with affordable, simple, and reliable coverage.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-5 py-lg-6 bg-white">
        <div className="container">
          <h2 className="section-title text-center mb-5">Company Overview</h2>
          <div className="overview-content rounded-4 p-5 p-md-6 shadow-sm border">
            <p className="overview-text mb-4">
              Established with the vision of expanding insurance accessibility across every corner of Nepal, <strong>Star Micro Insurance Company Limited</strong> is a licensed non-life micro insurance company approved by the Nepal Insurance Authority in Ashoj 2080 B.S.
            </p>
            <p className="overview-text mb-4">
              We were founded with a strong commitment to promote, develop, and manage micro insurance in Nepal, ensuring that low-income individuals, small entrepreneurs, and medium-sized enterprises can access affordable, simple, and reliable insurance services that safeguard their lives and properties.
            </p>
            <p className="overview-text mb-5">
              Backed by over two decades of combined experience in the insurance sector, our dedicated team is expanding branch networks and delivering trusted services throughout Nepal.
            </p>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="stat-box p-4 rounded-3 bg-white shadow-sm border border-2 border-warning-subtle">
                  <div className="stat-number fs-1 fw-bold text-warning">NPR 750M</div>
                  <div className="stat-label text-muted fw-semibold">Authorized Capital</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-box p-4 rounded-3 bg-white shadow-sm border border-2 border-warning-subtle">
                  <div className="stat-number fs-1 fw-bold text-warning">2080 B.S.</div>
                  <div className="stat-label text-muted fw-semibold">Established (Ashoj)</div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="stat-box p-4 rounded-3 bg-white shadow-sm border border-2 border-warning-subtle">
                  <div className="stat-number fs-1 fw-bold text-warning">20+ Years</div>
                  <div className="stat-label text-muted fw-semibold">Combined Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Core Values */}
      <section className="values-section py-5 py-md-6">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5 mb-md-6">
          <h2 className="display-5 fw-bold text-white">Our Core Values</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            The principles that drive every decision we make.
          </p>
        </div>

        {/* Grid - 4 cards in single row */}
        <div className="row g-4">
          {values.map((value, idx) => (
            <div className="col-12 col-md-6 col-lg-3" key={idx}>
              <div className="value-tile h-100 d-flex flex-column align-items-center text-center">
                <div className="bg-letter">{value.letter}</div>
                <span className="val-icon d-block mb-3">{value.icon}</span>
                <h3 className="val-title fw-bold mb-3">{value.title}</h3>
                <p className="val-desc flex-grow-1">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Timeline */}
      <section className="py-5 py-lg-6 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-warning fw-semibold letter-spacing-2 text-uppercase small">Milestones</span>
            <h2 className="mt-2">Our Journey</h2>
          </div>

          <div className="position-relative mx-auto" style={{ maxWidth: '1000px' }}>
            {/* Timeline Line */}
            <div className="timeline-line position-absolute top-0 bottom-0 start-50 translate-middle-x bg-warning" style={{ width: '2px' }}></div>

            {[
              { year: '2080 B.S.', title: 'Official Licensing', desc: 'Received license from the Nepal Insurance Authority, marking the beginning of our official journey to serve the nation.' },
              { year: 'Foundation', title: 'A Mission for Inclusion', desc: 'Established with a capital structure of NPR 750 Million specifically to serve underserved communities and grassroots levels.' },
              { year: 'Partnerships', title: 'Strategic Alliances', desc: 'Secured reinsurance partnerships with Nepal Re and Himalayan Re to ensure absolute reliability and financial strength.' },
              { year: 'Today', title: 'Expanding Horizons', desc: 'Rapidly growing our branch network and digital footprint to reach every province and protect every household.' }
            ].map((item, idx) => (
              <div
                key={idx}
                className={`d-flex flex-column flex-md-row mb-5 ${idx % 2 === 1 ? 'flex-md-row-reverse' : ''}`}
                style={{ paddingLeft: '50px', position: 'relative' }}
              >
                <div
                  className="timeline-icon rounded-circle bg-warning position-absolute start-0 translate-middle shadow"
                  style={{
                    top: '30px',
                    width: '40px',
                    height: '40px',
                    border: '4px solid white',
                  }}
                ></div>
                <div className="ms-md-5 mt-4 mt-md-0 bg-white p-4 rounded-3 shadow-sm border-start border-4 border-warning w-100">
                  <span className="text-warning fw-bold text-uppercase small">{item.year}</span>
                  <h3 className="mt-2">{item.title}</h3>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default About;