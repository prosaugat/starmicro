// src/components/CEOMessage.jsx

import React from 'react';
import ceomessage from '../assets/images/management/ceomessage.jpg';

const CEOMessage = ({ removeMargin = false }) => {
  return (
    <section className="ceo-section py-md">
      <div className="container" style={removeMargin ? {} : { marginTop: '90px' }}>
        <div className="row">
          <div className="col-md-7">
            <div className="ceo-content">
              <h2 className="text-warning fs-h2 mb-md">Message from our CEO</h2>
              
              <p className="ceo-text fs-body mb-md">
                At Star Micro Insurance, our vision is clear and purposeful: to make essential insurance accessible and affordable for every individual in Nepal, regardless of economic standing.
              </p>
              
              <p className="ceo-text fs-body mb-md">
                Since our foundation, we have remained committed to empowering those who have long been underserved by the insurance sector, safeguarding the dreams and livelihoods of families, workers, and small businesses that form the backbone of our nation.
              </p>
              
              <p className="ceo-text fs-body mb-md">
                Our focus lies in developing micro insurance solutions that deliver genuine financial security and peace of mind. We understand the challenges faced by low-income households and entrepreneurs, and this insight is reflected in every product we offer, designed to provide comprehensive protection for homes, properties, and livelihoods at a price that respects their means.
              </p>
              
              <p className="ceo-text fs-body mb-md">
                As we move forward, innovation and customer satisfaction remain at the heart of our operations. We continue to explore ways to improve our offerings and make the insurance experience simpler, faster, and more transparent for everyone.
              </p>
              
              <p className="ceo-text fs-body mb-md">
                Our mission is to ensure that every client feels secure knowing that Star Micro Insurance stands as a steadfast guardian of their well-being.
              </p>
              
              <p className="ceo-text fs-body mb-0">
                We are deeply grateful for the trust and confidence you place in us. Together, we will continue to strengthen Nepal's insurance culture through reliability, integrity, and care.
              </p>
            </div>
          </div>

          <div className="col-md-5">
            <div className="ceo-photo-wrapper">
              <div className="ceo-photo-sticky-container">
                <img 
                  src={ceomessage} 
                  alt="Mr. Bishwo Ram Timila, CEO" 
                  className="img-fluid rounded" 
                />
                <div className="ceo-signature mt-md">
                  <div className="ceo-name fs-h3 text-black">Mr. Bishwo Ram Timila</div>
                  <div className="ceo-title fs-body">Chief Executive Officer</div>
                  <div className="company-name fs-small text-muted">Star Micro Insurance Company Limited</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CEOMessage;