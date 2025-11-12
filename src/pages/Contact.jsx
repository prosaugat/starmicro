import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="py-5 py-md-6 page-contact">
      <div className="container " style={{ marginTop: '90px' }}>
        <div className="mb-5 mb-md-6">
          <h1 className="display-5 fw-bold text-primary">Secure Your Future with Confidence</h1>
          <p className="text-muted">
            We are here to help protect your future with comprehensive insurance solutions. Our commitment is to safeguard your long-term well-being by offering tailored coverage options.
          </p>
        </div>

        {/* Contact Section: Cards + Form */}
        <div className="row g-4 mb-5">
          <div className="col-lg-4 ">
            {/* <div className="map-responsive-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.206182208272!2d85.314474180731!3d27.71091961476364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19b788703d0b%3A0x74279ebef95b6c38!2sStar%20Micro%20Insurance%20Co.%20Ltd!5e0!3m2!1sen!2snp!4v1762854523296!5m2!1sen!2snp"
                title="Star Micro Insurance Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div> */}

          </div>

          {/* Right Column: Contact Form */}
          <div className="col-lg-8">
            <div className="bg-white p-4 p-md-5 rounded shadow-sm">
              <ContactForm />
            </div>
          </div>
        </div>



      </div>
    </div>
  );
};

export default Contact;