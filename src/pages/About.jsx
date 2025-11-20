// src/pages/About.jsx

import React from "react";
import SEO from '../components/SEO';

const About = () => {
  return (
    <div className="page-about">
      <SEO
        title="About Us"
        description="Learn about Star Micro Insurance's mission, vision, and leadership team."
      />
      <div className="container py-md" style={{ marginTop: '90px' }}>
        <h2 className="text-center fs-h1 mb-md">About Us</h2>

        {/* Company Overview */}
        <section className="mb-md">
          <p className="fs-body mb-md">
            Established with the vision of expanding insurance accessibility across every corner of Nepal, 
            <strong> Star Micro Insurance Company Limited</strong> is a licensed non-life micro insurance company 
            approved by the Nepal Insurance Authority in Ashoj 2080 B.S.
          </p>
          <p className="fs-body mb-md">
            We were founded with a strong commitment to promote, develop, and manage micro insurance in Nepal, 
            ensuring that low-income individuals, small entrepreneurs, and medium-sized enterprises can access 
            <strong> affordable, simple, and reliable</strong> insurance services that safeguard their lives and properties.
          </p>
          <p className="fs-body">
            Our authorized capital is NPR 750 million, and we are proudly reinsured through 
            <strong> Nepal Reinsurance Company</strong> and <strong> Himalayan Reinsurance Company</strong>, 
            ensuring the strength, stability, and credibility of our coverage. Backed by over two decades of 
            combined experience in the insurance sector, our dedicated team is expanding branch networks 
            and delivering trusted services throughout Nepal.
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="d-flex flex-column gap-md mb-md">
          <div>
            <h3 className="fs-h3 fw-bold mb-md text-accent">Our Vision</h3>
            <p className="fs-body">
              To become a trusted partner in protecting lives and properties by ensuring insurance accessibility to every citizen across Nepal.
            </p>
          </div>
          <div>
            <h3 className="fs-h3 fw-bold mb-md text-accent">Our Mission</h3>
            <p className="fs-body">
              To provide affordable, simple, and accessible micro insurance services to all — especially low-income groups and marginalized communities — ensuring a secure and sustainable future for every individual.
            </p>
          </div>
        </section>

        {/* Core Values - S.T.A.R. */}
        <section>
          <h3 className="fs-h3 fw-bold mb-md text-accent">Our Core Values – S.T.A.R.</h3>
          <div className="row g-4">
            <div className="col-md-3 col-sm-6">
              <div className="p-md bg-light rounded h-100">
                <h4 className="fw-bold text-primary fs-h4">S – Sustainable</h4>
                <p className="fs-small mb-0">We design long-term solutions that support Nepal's financial resilience and inclusive growth.</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="p-md bg-light rounded h-100">
                <h4 className="fw-bold text-primary fs-h4">T – Trustworthy</h4>
                <p className="fs-small mb-0">Integrity, transparency, and accountability guide every interaction with our customers.</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="p-md bg-light rounded h-100">
                <h4 className="fw-bold text-primary fs-h4">A – Affordable</h4>
                <p className="fs-small mb-0">Premiums are tailored for low-income households and small businesses across Nepal.</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="p-md bg-light rounded h-100">
                <h4 className="fw-bold text-primary fs-h4">R – Reliable</h4>
                <p className="fs-small mb-0">Fast, fair, and dependable claim settlements build lasting trust in every community we serve.</p>
              </div>
            </div>
          </div>
          <p className="text-center mt-md fs-body">
            At Star Micro Insurance, these four pillars define our purpose. We are committed to delivering 
            <strong> Sustainable, Trustworthy, Affordable, and Reliable</strong> insurance services with a customer-first approach 
            and a long-term vision for Nepal's financial inclusion.
          </p>
        </section>
      </div>
    </div>
  );
};
export default About;