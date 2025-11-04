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
    { name: 'Branches', href: '/branches' },
    { name: 'Claims', href: '/claims' },
    { name: 'Career', href: '/career' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="footer-dark footer">
      <div className="container py-4">
        {/* =========================
            ROW 1: Logo + Links + InfoCards
        ========================== */}
        <div className="row g-4 align-items-start mb-4">
          {/* ===== LEFT: Logo + Tagline ===== */}
          <div className="col-lg-4 col-md-12">
            <img src={logo} alt="Star Micro Insurance" height="50%" className="mb-3" />
            <h2 className="h5 fw-normal text-black mb-2">Star Microinsurance Company Ltd.</h2>
            <p className="footer__slogan">
               Star Micro Insurance is committed to securing your future. Providing reliable and affordable insurance solutions with trust and care.
            </p>
          </div>

          {/* ===== MIDDLE: Quick Links ===== */}
          <div className="col-lg-4 col-md-6">
            <div className="row">
              <div className="col-6">
                <h4 className="h6 mb-2 text-black">Quick Links</h4>
                <ul className="list-unstyled mb-0">
                  {quickLinks.slice(0, 4).map((link, index) => (
                    <li key={index} className="mb-1">
                      <a href={link.href} className="footer__link">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-6">
                <h4 className="h6 mb-2 text-black">Company</h4>
                <ul className="list-unstyled mb-0">
                  {quickLinks.slice(4).map((link, index) => (
                    <li key={index} className="mb-1">
                      <a href={link.href} className="footer__link">{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ===== RIGHT: Info Cards ===== */}
          <div className="col-lg-4 col-md-6">
            <h4 className="h6 mb-3">Contact & Location</h4>
            {/* <div className="row"> */}
              <div className="col-md-6">
                <h5 className="h6 mt-2 mb-2">Head Office</h5>
                <ul className="list-unstyled">
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-phone me-2"></i> 041-591453
                  </li>
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-envelope me-2"></i> info@starmicroinsure.com
                  </li>
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-map-marker-alt me-2"></i> Bhanuchowk-1, Dhanusha, Janakpurdham, Nepal
                  </li>
                </ul>
              </div>
              <hr className="border-warning my-4" />
              <div className="col-md-6">
                <h5 className="h6 mt-2 mb-2">Province Office</h5>
                <ul className="list-unstyled">
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-phone me-2"></i> 01-5350859 / 01-5350860
                  </li>
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-envelope me-2"></i> info@starmicroinsure.com
                  </li>
                  <li className="mb-1 d-flex align-items-center">
                    <i className="fas fa-map-marker-alt me-2"></i> Durbarmarg , Tindhara Kathmandu Metropolitan City, Kathmandu, Bagamati
                  </li>
                </ul>
              </div>
            {/* </div> */}

          </div>
        </div>

        <hr className="border-warning my-4" />

        {/* =========================
            ROW 2: Officer Cards
        ========================== */}
        <div className="row g-3 mb-4">
          <div className="col-lg-6 col-md-12 d-flex justify-content-center">
            <OfficerCard
              image={dceo}
              name="Deependra Raj Gautam"
              position="Deputy Chief Executive Officer"
              contactNo="9851046090"
              title="Information Officer"
            />
          </div>
          <div className="col-lg-6 col-md-12 d-flex justify-content-center">
            <OfficerCard
              image={brand}
              name="Aman Bhatta"
              position="Dy. Manager / Admin and Branding Head"
              contactNo="9802356514"
              title="Nodal Officer"
            />
          </div>
        </div>

        <hr className="border-warning my-4" />

        {/* =========================
            ROW 3: Copyright + Social
        ========================== */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center footer__bottom">
          <div className="text-center text-md-start mb-2 mb-md-0">
            © 2025 Star Micro Insurance Company Limited. All rights reserved.
          </div>
          <div className="d-flex gap-2">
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
