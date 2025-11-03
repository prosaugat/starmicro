// src/components/Footer.jsx
import logo from '../assets/images/logo.png';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Claims', href: '/claims' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' }
  ];

  return (
    <footer className="footer">
      <div className="container py-5">
        {/* ===== ROW 1: Logo + Quick Links + Contact Info ===== */}
        <div className="row g-5 mb-5">
          {/* 1. Logo + Tagline */}
          <div className="col-lg-3 col-md-6">
            <img src={logo} alt="Star Micro Insurance" height="50" className="mb-3" />
            <h2 className="h5 fw-normal mb-3">Star Micro Insurance Company Ltd.</h2>
            <p className="footer__slogan">
              Providing reliable and affordable insurance solutions with trust and care. Star Micro Insurance is committed to securing your future.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h4 className="h6 mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a href={link.href} className="footer__link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact & Location */}
          <div className="col-lg-7 col-md-12">
            <h4 className="h6 mb-3">Contact & Location</h4>
            <div className="row">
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
                    <i className="fas fa-map-marker-alt me-2"></i> Durbarmarg, Teendhara, Kathmandu
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ===== ROW 2: Contact Officers (Modern Cards) ===== */}
        <div className="row g-4 mb-5">
          {/* Information Officer Card */}
          <div className="col-lg-6 col-md-12">
            <div className="card footer__officer-card">
              <div className="card-body p-4 d-flex gap-3 align-items-start">
                <img
                  src="../assets/images/deependra.jpg"
                  alt="Deependra Raj Gautam"
                  className="rounded-circle footer__officer-img"
                  width="60"
                  height="60"
                />
                <div>
                  <div className="footer__officer-title">Information Officer</div>
                  <div className="mt-1">
                    <div>Deependra Raj Gautam</div>
                    <div className="small opacity-75">DCEO</div>
                    <div className="mt-2 d-flex align-items-center">
                      <i className="fas fa-phone me-2"></i>
                      <span>9851046090</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nodal Officer Card */}
          <div className="col-lg-6 col-md-12">
            <div className="card footer__officer-card">
              <div className="card-body p-4 d-flex gap-3 align-items-start">
                <img
                  src="../assets/images/aman.jpg"
                  alt="Aman Bhatta"
                  className="rounded-circle footer__officer-img"
                  width="60"
                  height="60"
                />
                <div>
                  <div className="footer__officer-title">Nodal Officer</div>
                  <div className="mt-1">
                    <div>Aman Bhatta</div>
                    <div className="small opacity-75">Dy. Manager / Admin and Branding Head</div>
                    <div className="mt-2 d-flex align-items-center">
                      <i className="fas fa-phone me-2"></i>
                      <span>9802356514</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== BOTTOM: Divider + Copyright + Social ===== */}
        <hr className="footer__divider my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center footer__bottom">
          <div className="text-center text-md-start">
            © 2025 Star Micro Insurance Company Limited. All rights reserved.
          </div>
          <div className="mt-3 mt-md-0 d-flex gap-3">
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