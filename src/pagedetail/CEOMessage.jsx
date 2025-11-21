import React from 'react';
import ceomessage from '../assets/images/management/ceomessage.jpg';
import '../styles/pages/CEOMessage.css'; // Using your perfect CSS

const CEOMessage = ({ removeMargin = false }) => {
  return (
    <section className='ceo-section'>
      <div className="container-ceo"style={removeMargin ? {} : { marginTop: '90px' }}>
        {/* LEFT: Sticky Sidebar */}
        <div className="ceo-sidebar">
          <div className="image-wrapper">
            <img 
              src={ceomessage} 
              alt="CEO Portrait" 
              className="ceo-photo"
            />
          </div>
          <div className="ceo-info">
            <h3 className="ceo-name">Mr. Bishwo Ram Timila</h3>
            <span className="ceo-role">
              Chief Executive Officer <br />
              Star Micro Insurance Company Ltd.
            </span>
          </div>
        </div>

        {/* RIGHT: Scrolling Content */}
        <div className="message-body">
          <span className="section-tag">From the Desk of the CEO</span>
          <h1 className="message-headline">
            Empowering Every Household with Financial Security
          </h1>

          <p className="message-text">
            At Star Micro Insurance, our vision is clear and purposeful: to make essential insurance accessible and affordable for every individual in Nepal, regardless of economic standing.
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

export default CEOMessage;