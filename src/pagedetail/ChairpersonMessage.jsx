// src/components/ChairpersonMessage.jsx

import React from 'react';
import prajuni from '../assets/images/75.jpg';

const ChairpersonMessage = () => {
  return (
    <section className="chairperson-section py-md">
      <div className="container" style={{marginTop:'90px'}}>
        <div className="row">
          {/* Image Column */}
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="chairperson-photo-wrapper">
              <img 
                src={prajuni} 
                alt="Chairperson" 
                className="img-fluid rounded shadow" 
              />
              <div className="chairperson-signature mt-md">
                <div className="chairperson-name fs-h3 text-black">Mrs. Prajuni Shrestha</div>
                <div className="chairperson-title fs-small text-muted">Chairperson</div>
                <div className="company-name fs-small text-muted">Star Micro Insurance Company Limited</div>
              </div>
            </div>
          </div>
          
          {/* Message Column */}
          <div className="col-lg-8">
            <h2 className="fs-h2 text-warning mb-md">Message from our Chairperson</h2>
            
            <p className="lead fs-h3 mb-md">
              At Star Micro Insurance, our commitment is simple — we try to create a safer and more secure future for everyone we serve. Our journey began with a clear and important purpose — to bring insurance to every corner of Nepal.
            </p>
            
            <p className="fs-body mb-md">
              Since our foundation, we have remained committed to empowering those who have long been underserved by the insurance sector, safeguarding the dreams and livelihoods of families, workers, and small businesses that form the backbone of our nation.
            </p>
            
            <p className="fs-body mb-md">
              Our focus lies in developing micro insurance solutions that deliver genuine financial security and peace of mind. We understand the challenges faced by low-income households and entrepreneurs, and this insight is reflected in every product we offer, designed to provide comprehensive protection for homes, properties, and livelihoods at a price that respects their means.
            </p>
            
            <p className="fs-body mb-md">
              As we move forward, innovation and customer satisfaction remain at the heart of our operations. We continue to explore ways to improve our offerings and make the insurance experience simpler, faster, and more transparent for everyone.
            </p>
            
            <p className="fs-body mb-md">
              Our mission is to ensure that every client feels secure knowing that Star Micro Insurance stands as a steadfast guardian of their well-being.
            </p>
            
            <p className="fs-body mb-0">
              We are deeply grateful for the trust and confidence you place in us. Together, we will continue to strengthen Nepal's insurance culture through reliability, integrity, and care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChairpersonMessage;