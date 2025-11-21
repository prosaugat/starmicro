import React from 'react';
import prajuni from '../assets/images/75.jpg';
import '../styles/pages/ChairpersonMessage.css'; // Using custom CSS

const ChairpersonMessage = ({ removeMargin = false }) => {
  return (
    <section className={`chairperson-section ${removeMargin ? 'no-top-margin' : ''}`}>
      <div className="chairperson-container">
        {/* LEFT: Sticky Sidebar */}
        <div className="chairperson-sidebar">
          <div className="image-wrapper">
            <img 
              src={prajuni} 
              alt="Chairperson" 
              className="chairperson-photo"
            />
          </div>
          <div className="chairperson-info">
            <h3 className="chairperson-name">Mrs. Prajuni Shrestha</h3>
            <span className="chairperson-role">
              Chairperson<br />
              Star Micro Insurance Company Limited
            </span>
          </div>
        </div>

        {/* RIGHT: Scrolling Content */}
        <div className="message-body">
          <span className="section-tag">Message from our Chairperson</span>
          <h1 className="message-headline">
            Creating a Safer and More Secure Future for Everyone
          </h1>

          <p className="message-text">
            At Star Micro Insurance, our commitment is simple — we try to create a safer and more secure future for everyone we serve. Our journey began with a clear and important purpose — to bring insurance to every corner of Nepal.
          </p>

          <p className="message-text">
            Since our foundation, we have remained committed to empowering those who have long been underserved by the insurance sector, safeguarding the dreams and livelihoods of families, workers, and small businesses that form the backbone of our nation.
          </p>

          <p className="message-text">
            Our focus lies in developing micro insurance solutions that deliver genuine financial security and peace of mind. We understand the challenges faced by low-income households and entrepreneurs, and this insight is reflected in every product we offer, designed to provide comprehensive protection for homes, properties, and livelihoods at a price that respects their means.
          </p>

          <p className="message-text">
            As we move forward, innovation and customer satisfaction remain at the heart of our operations. We continue to explore ways to improve our offerings and make the insurance experience simpler, faster, and more transparent for everyone.
          </p>

          <div className="highlight-quote">
            <p>
              "Our mission is to ensure that every client feels secure knowing that Star Micro Insurance stands as a steadfast guardian of their well-being."
            </p>
          </div>

          <p className="message-text">
            We are deeply grateful for the trust and confidence you place in us. Together, we will continue to strengthen Nepal's insurance culture through reliability, integrity, and care.
          </p>

          <div className="end-mark"></div>
        </div>
      </div>
    </section>
  );
};

export default ChairpersonMessage;