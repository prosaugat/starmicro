import React from 'react';

const IntroSection = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container"style={{ marginTop: '90px' }}>
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <h2 className="h3 mb-4">About Star Micro Insurance</h2>
            <p className="lead">
              At Star Micro Insurance Company Limited, we are committed to bringing accessible and affordable insurance services to every individual and business across Nepal.
            </p>
            <p>
              Our focus lies in empowering communities through innovative non-life micro insurance solutions that protect against life’s uncertainties. With a team of experienced professionals, a strong branch network, and a dedication to customer satisfaction, we ensure that insurance is not just a policy—it’s a promise of security and trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;