// src/components/Footer.jsx
import logo from '../assets/images/logo.png';
import dceo from '../assets/images/management/DCEO.jpg';
import brand from '../assets/images/hod/brand.jpg';
import OfficerCard from '../ui/OfficerCard';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/team' },
    { name: 'Products', href: '/products' },
  ];

  const companyLinks = [
    { name: 'Branches', href: '/branches' },
    { name: 'Claims', href: '/claim' },
    { name: 'Career', href: '/career' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="footer-dark bg-dark text-white py-5">
      <div className="container">
        {/* Main Footer Content Row */}
        <div className="row g-4 mb-4">
          {/* Column 1: Logo & Tagline */}
          <div className="col-lg-3 col-md-6">
            <h2 className="h5 fw-bold mb-2">Star Microinsurance Company Ltd.</h2>
            <p className="text-white">
              Star Micro Insurance is committed to securing your future. Providing reliable and affordable insurance solutions with trust and care.
            </p>
            <div className="mb-4">
              <h4 className="h6 fw-bold mb-3 text-center">Contact Us </h4>
              <ul className="list-unstyled mb-0">
                <li className="mb-2 d-flex align-items-start">
                  <i className="fas fa-phone me-2 mt-1"></i> 041-591453/01-5350859 / 01-5350860
                </li>
                <li className="mb-2 d-flex align-items-start">
                  <i className="fas fa-envelope me-2 mt-1"></i> info@starmicroinsure.com
                </li>
                <li className="d-flex align-items-start">
                  <i className="fas fa-map-marker-alt me-2 mt-1"></i> Bhanuchowk-1, Dhanusha, Janakpurdham, Nepal
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-4 col-md-6">
            <div className="row">
              <div className="col-6">
                <h4 className="h6 fw-bold mb-3">Quick Links</h4>
            <ul className="list-unstyled mb-0">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a href={link.href} className="text-white text-decoration-none">{link.name}</a>
                </li>
              ))}
            </ul>
              </div>
              {/* Column 3: Company Links */}
          <div className="col-6">
            <h4 className="h6 fw-bold mb-3">Company</h4>
            <ul className="list-unstyled mb-0">
              {companyLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a href={link.href} className="text-white text-decoration-none">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
            </div>
          </div>          

          {/* Column 4: Contact & Location */}
          <div className="col-lg-3 col-md-6">
            <h2 className='text-justify'>Find Us Here</h2>
           <div className="map-responsive-container">
             <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.206182208272!2d85.314474180731!3d27.71091961476364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19b788703d0b%3A0x74279ebef95b6c38!2sStar%20Micro%20Insurance%20Co.%20Ltd!5e0!3m2!1sen!2snp!4v1762854523296!5m2!1sen!2snp"
              width="600"
              height="300"
              style={{
                border: 0,
                borderRadius: '0.375rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
           </div>
          </div>                        
        </div>

        {/* Divider Line */}
        <hr className="border-secondary my-4" />

        {/* Officer Cards Row */}
        <div className="row g-4 mb-4">
          <div className="col-lg-6 col-md-12">
            <div className="bg-dark p-3 rounded-3 border border-secondary h-100 d-flex align-items-center">
              <div className="d-flex align-items-center gap-3">
                {/* Image is now a rectangle, not a circle */}
                <img src={dceo} alt="Deependra Raj Gautam" className="rounded-3" width="80" height="80" />
                <div>
                  <h5 className="h6 fw-bold text-warning mb-1">Information Officer</h5>
                  <p className="fw-bold mb-1">Deependra Raj Gautam</p>
                  <p className="small text-white mb-1">Deputy Chief Executive Officer</p>
                  <p className="mb-0"><i className="fas fa-phone me-1"></i> 9851046090</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="bg-dark p-3 rounded-3 border border-secondary h-100 d-flex align-items-center">
              <div className="d-flex align-items-center gap-3">
                {/* Image is now a rectangle, not a circle */}
                <img src={brand} alt="Aman Bhatta" className="rounded-3" width="80" height="80" />
                <div>
                  <h5 className="h6 fw-bold text-warning mb-1">Nodal Officer</h5>
                  <p className="fw-bold mb-1">Aman Bhatta</p>
                  <p className="small text-white mb-1">Dy. Manager / Admin and Branding Head</p>
                  <p className="mb-0"><i className="fas fa-phone me-1"></i> 9802356514</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Divider */}
        <hr className="border-secondary my-4" />

        {/* Copyright & Social Icons */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="text-center text-md-start mb-2 mb-md-0">
            © 2025 Star Micro Insurance Company Limited. All rights reserved.
          </div>
          <div className="d-flex gap-3">
            {[
              { icon: 'instagram', label: 'Instagram' },
              { icon: 'facebook-f', label: 'Facebook' },
              { icon: 'linkedin-in', label: 'LinkedIn' }
            ].map(({ icon, label }) => (
              <a
                key={icon}
                href="#"
                className="footer__social-btn"
                aria-label={label}
              >
                <i className={`fab fa-${icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;