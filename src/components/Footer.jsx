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
    <footer className="footer bg-dark text-white py-5">
      <div className="container">
        {/* Main Footer Content */}
        <div className="row g-4 mb-4">
          {/* 1. Logo + Tagline */}
          <div className="col-lg-3 col-md-6">
            <img src={logo} alt="Star Micro Insurance" height="50" className="mb-3" />
            <h2 className="h5 fw-normal mb-3">Star Micro Insurance Company Ltd.</h2>
            <p className="small opacity-75">
              Providing reliable and affordable insurance solutions with trust and care. Star Micro Insurance is committed to securing your future.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h4 className="h6 mb-3">Quick Links</h4>
            <ul className="list-unstyled small">
              {quickLinks.map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={link.href}
                    className="text-white text-decoration-none opacity-75 hover-opacity-100"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact & Location */}
          <div className="col-lg-3 col-md-6">
            <h4 className="h6 mb-3">Contact & Location</h4>

            <h5 className="h6 mt-3 mb-2">Head Office</h5>
            <ul className="list-unstyled small opacity-75">
              <li className="mb-1">
                <i className="fas fa-phone me-2"></i> 041-591453
              </li>
              <li className="mb-1">
                <i className="fas fa-envelope me-2"></i> info@starmicroinsure.com
              </li>
              <li className="mb-1">
                <i className="fas fa-map-marker-alt me-2"></i> Bhanuchowk-1, Dhanusha, Janakpurdham, Nepal
              </li>
            </ul>

            <h5 className="h6 mt-3 mb-2">Province Office</h5>
            <ul className="list-unstyled small opacity-75">
              <li className="mb-1">
                <i className="fas fa-phone me-2"></i> 01-5350859 / 01-5350860
              </li>
              <li className="mb-1">
                <i className="fas fa-envelope me-2"></i> info@starmicroinsure.com
              </li>
              <li className="mb-1">
                <i className="fas fa-map-marker-alt me-2"></i> Durbarmarg, Teendhara, Kathmandu
              </li>
            </ul>
          </div>

          {/* 4. Contact Officers */}
          <div className="col-lg-4 col-md-6">
            <h4 className="h6 mb-3">Contact Officers</h4>

            {/* Information Officer */}
            <div className="d-flex gap-3 mb-4 align-items-start">
              <img
                src="../assets/images/deependra.jpg"
                alt="Deependra Raj Gautam"
                className="rounded-circle flex-shrink-0 border border-2 border-warning-subtle"
                width="60"
                height="60"
              />
              <div>
                <div className="fw-medium">Information Officer</div>
                <div className="small opacity-75">
                  <div>Deependra Raj Gautam</div>
                  <div>DCEO</div>
                  <div>
                    <i className="fas fa-phone me-2"></i> 9851046090
                  </div>
                </div>
              </div>
            </div>

            {/* Nodal Officer */}
            <div className="d-flex gap-3 align-items-start">
              <img
                src="../assets/images/aman.jpg"
                alt="Aman Bhatta"
                className="rounded-circle flex-shrink-0 border border-2 border-warning-subtle"
                width="60"
                height="60"
              />
              <div>
                <div className="fw-medium">Nodal Officer</div>
                <div className="small opacity-75">
                  <div>Aman Bhatta</div>
                  <div>Dy. Manager / Admin and Branding Head</div>
                  <div>
                    <i className="fas fa-phone me-2"></i> 9802356514
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Moved outside the .row */}
        <hr className="my-4 border-warning opacity-50" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75">
          <div>© 2025 Star Micro Insurance Company Limited. All rights reserved.</div>
          <div className="mt-2 mt-md-0">
            <div className="d-flex gap-3">
              {[
                { icon: 'instagram', label: 'Instagram' },
                { icon: 'facebook-f', label: 'Facebook' },
                { icon: 'linkedin-in', label: 'LinkedIn' }
              ].map(({ icon, label }) => (
                <a key={icon} href="#" className="text-warning" aria-label={label}>
                  <i className={`fab fa-${icon} fs-5`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;