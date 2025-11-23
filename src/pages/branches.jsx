import React, { useState, useEffect } from 'react';
import '../styles/pages/branches.css'
import nepalMap from '../assets/images/nepalMap.png'
const Branches = () => {
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Data remains the same
  const mainOffices = [
    {
      province: 'Bagmati',
      district: 'Kathmandu',
      location: 'Durbarmarg',
      address: 'Durbarmarg-01, Kathmandu',
      phone: '01-5350859, 01-5350860',
      type: 'main'
    },
    {
      province: 'Madesh',
      district: 'Dhanusha',
      location: 'Janakpur',
      address: 'Bhanuchowk-01, Janakpur',
      phone: '041-591453',
      type: 'main'
    },
  ];

  const subBranches = [
    { province: 'Bagmati', district: 'Bharatpur', subBranch: 'Chitwan', address: 'Geetanagar-06, Bharatpur, Chitwan', contact: 'Prakash Baral', phone: '9802356708', type: 'sub' },
    { province: 'Bagmati', district: 'Sindhuli', subBranch: 'Sindhuli', address: 'Kamalamai-06, 2 no bazar, Sindhuli', contact: 'Asmita Ghising', phone: '9802356726', type: 'sub' },
    { province: 'Bagmati', district: 'Nuwakot', subBranch: 'Trishuli', address: 'Bidur-4, Nuwakot', contact: 'Samjhana Dawadi', phone: '9802356527', type: 'sub' },
    { province: 'Lumbini', district: 'Rupandehi', subBranch: 'Butwal', address: 'Kalikanagar-09, Butwal', contact: 'Yubraj Neupane', phone: '9802356528', type: 'sub' },
    { province: 'Lumbini', district: 'Dang', subBranch: 'Tulsipur', address: 'Tulsipur Sub-Metropolitan Ward 5', contact: 'Bishal Pokhrel', phone: '9802356721', type: 'sub' },
    { province: 'Lumbini', district: 'Banke', subBranch: 'Nepalgunj', address: 'Nepalgunj-18,Banke', contact: 'Rabinnath Tiwari', phone: '9802356709', type: 'sub' },
    { province: 'Karnali', district: 'Surkhet', subBranch: 'surkhet', address: 'Birendranagar-6, Surket', contact: 'Chandra Thapa', phone: '9802356526', type: 'sub' },
    { province: 'Koshi', district: 'Morang', subBranch: 'Biratnagar', address: 'Biratnagar Nagarpalika Ward 7', contact: 'Bikash Niraula', phone: '9802397896', type: 'sub' },
    { province: 'Koshi', district: 'Okhaldhunga', subBranch: 'Okhaldhunga', address: 'Siddhicharan nagarpalika Ward 12', contact: 'Niraj Khatri', phone: '9802356609', type: 'sub' },
    { province: 'Koshi', district: 'Jhapa', subBranch: 'Dhulabari', address: 'Mechinagar Nagarpalika Ward 10', contact: 'Bal Krishna Subedi', phone: '9802356725', type: 'sub' },
    { province: 'Koshi', district: 'Jhapa', subBranch: 'Damak', address: 'Damak-05', contact: 'Ganesh Khatri', phone: '9802375383', type: 'sub' },
    { province: 'Sudarpaschim', district: 'Kanchanpur', subBranch: 'Mahendranagar', address: 'Bhimdhatta-04, Mahendranagar', contact: 'Yogesh Chand', phone: '9802356604', type: 'sub' },
    { province: 'Sudarpaschim', district: 'Kailali', subBranch: 'Tikapur', address: 'Tikapur-01, Kailali', contact: 'Mohit Bhattarai', phone: '9802356728', type: 'sub' },
    { province: 'Sudarpaschim', district: 'Kailali', subBranch: 'Dhangadhi', address: 'Dhangadhi-03, Chauraha', contact: 'Muna Ghimire', phone: '9802356602', type: 'sub' },
    { province: 'Madesh', district: 'Mahottari', subBranch: 'Bardibas', address: 'Bardibas yatayat-1, Mahottari', contact: 'Bimal Kumar Sah', phone: '9802356524', type: 'sub' },
    { province: 'Madesh', district: 'Parsa', subBranch: 'Birgunj', address: 'Yatayat Road-13, Birgunj', contact: 'Deepak Amtya', phone: '9802356709', type: 'sub' },
    { province: 'Madesh', district: 'Siraha', subBranch: 'Golbazar', address: 'Golbazar-04, Siraha', contact: '', phone: '', type: 'sub' },
    { province: 'Madesh', district: 'Saptari', subBranch: 'Rajbiraj', address: 'Rajbiraj Nagarpalika Ward 9', contact: 'Uday Chandra Thakur', phone: '9802356608', type: 'sub' },
    { province: 'Madesh', district: 'Rautahat', subBranch: 'Rautahat', address: 'Chandrapur-4, Rautahat', contact: 'Rupesh Kumar Jha', phone: '9802356525', type: 'sub' },
    { province: 'Madesh', district: 'Sarlahi', subBranch: 'Lalbhandi', address: 'Lalbandi-7, Sarlahi', contact: 'Susan Prasad Lamichhane', phone: '9802356518', type: 'sub' },
    { province: 'Madesh', district: 'Sarlahi', subBranch: 'Hariwon', address: 'Hariwan -11, sarlahi', contact: 'Khem Raj Dahal', phone: '9802356722', type: 'sub' },
    { province: 'Gandaki', district: 'Kaski', subBranch: 'Pokhara', address: 'Newroad-08, Pokhara', contact: 'Sudarshan Pokhrel', phone: '9802356603', type: 'sub' },
  ];

  const allBranches = [...mainOffices, ...subBranches];
  const provinces = [...new Set(allBranches.map(branch => branch.province))];

  const filteredBranches = allBranches.filter(branch => {
    const matchesProvince = selectedProvince === 'all' || branch.province === selectedProvince;
    const matchesSearch =
      branch.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (branch.subBranch && branch.subBranch.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (branch.contact && branch.contact.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesProvince && matchesSearch;
  });

  // Generate email based on branch name
  const generateEmail = (branch) => {
    const branchName = branch.type === 'main'
      ? branch.location
      : branch.subBranch;
    return `${branchName.toLowerCase().replace(/\s+/g, '')}@starmicro.com.np`;
  };

  // Get first phone number and format for tel link
  const getPhoneDetails = (phoneString) => {
    const phones = phoneString.split(',').map(p => p.trim());
    const firstPhone = phones[0];
    const telNumber = `+977${firstPhone.replace(/\D/g, '')}`;
    return { display: firstPhone, tel: telNumber };
  };

  // Inject branch card styles
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="bg-light">
      {/* HEADER */}
      <header className="bg-white shadow-sm py-3">
        <div className="container d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div className="rounded-circle d-flex justify-content-center align-items-center"
              style={{ width: 40, height: 40, background: "linear-gradient(90deg,#0d6efd,#20c997)" }}>
              <span className="text-white fw-bold">SMI</span>
            </div>
            <h1 className="h4 fw-bold m-0">Star Micro Insurance</h1>
          </div>

          <nav className="d-none d-md-flex gap-4 fw-semibold">
            <a href="/" className="text-dark text-decoration-none">Home</a>
            <a href="/branches" className="text-primary text-decoration-none">Branches</a>
            <a href="/products" className="text-dark text-decoration-none">Products</a>
            <a href="/contact" className="text-dark text-decoration-none">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION WITH MAP */}
      <section className="text-white py-5 position-relative overflow-hidden"
        style={{
          background: "linear-gradient(90deg,#0d6efd,#20c997)",
          minHeight: '500px'
        }}>
        {/* Map Background */}
        <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden">
          <img
            src={nepalMap}
            alt="Nepal Map"
            className="w-100 h-100 object-fit-cover opacity-20"
            style={{ zIndex: 1 }}
          />
        </div>

        {/* Content Overlay */}
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold mb-3 text-black">Our Branch Network Across Nepal</h2>
              <p className="lead w-75 text-black">
                Serving communities throughout Nepal with accessible microinsurance solutions.
                Find your nearest branch today.
              </p>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="d-flex justify-content-center">
                <div className="border border-3 border-white rounded-circle p-2 d-flex align-items-center justify-content-center"
                  style={{ width: '250px', height: '250px', background: 'rgba(255,255,255,0.1)' }}>
                  <div className="text-center">
                    <div className="fs-1 fw-bold">{filteredBranches.length}</div>
                    <div className="small">Branches</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTER */}
      <section className="bg-white py-4 shadow-sm">
        <div className="container">
          <div className="row gy-3 align-items-center">
            <div className="col-md-8 d-flex gap-3">
              <div className="position-relative flex-grow-1">

                <select
                  className="form-select py-2"
                  value={selectedProvince}
                  onChange={(e) => setSelectedProvince(e.target.value)}
                >
                  <option value="all">All Provinces</option>
                  {provinces.map((province, index) => (
                    <option key={index} value={province}>{province}</option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                className="form-control py-2"
                placeholder="Search branches by district, address, or contact..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

            </div>

            <div className="col-md-4 text-md-end text-muted fw-semibold">
              {filteredBranches.length} branches found
            </div>
          </div>
        </div>
      </section>

      {/* BRANCH CARDS - NEW DESIGN */}
      <section className="py-5">
        <div className="branches-container">
          <div className="branches-header">
            <p className="branches-count" id="branchCount">
              Showing {filteredBranches.length} {filteredBranches.length === 1 ? 'branch' : 'branches'}
            </p>
          </div>

          <div className="branches-grid">
            {filteredBranches.map((branch, i) => {
              // Compute branch name based on type
              const branchName = branch.type === 'main'
                ? `${branch.location} Office`
                : `${branch.subBranch} Branch`;

              // Get contact person (use generic for main offices)
              const contactPerson = branch.type === 'main'
                ? "Branch Manager"
                : branch.contact || "N/A";

              // Generate email and phone details
              const email = generateEmail(branch);
              const { display: phoneDisplay, tel: phoneTel } = getPhoneDetails(branch.phone);

              return (
                <div
                  key={i}
                  className="branch-card"
                  data-province={branch.province.toLowerCase().replace(/\s+/g, '')}
                  data-district={branch.district.toLowerCase().replace(/\s+/g, '')}
                  data-branch={branchName.toLowerCase().replace(/\s+/g, '-')}
                >
                  <div className="branch-content">
                    <span className="branch-province">{branch.province}</span>
                    <h2 className="branch-district">{branch.district}</h2>
                    <h3 className="branch-name">{branchName}</h3>
                    <p className="branch-address">{branch.address}</p>
                  </div>
                  <div className="contact-info">
                    <div className="contact-title">Contact Details</div>
                    <div className="contact-item">
                      <div>
                        <div className="contact-label">Contact Person</div>
                        <div className="contact-value">{contactPerson}</div>
                      </div>
                    </div>
                    <div className="contact-item">
                      <div>
                        <div className="contact-label">Phone</div>
                        <div className="contact-value">
                          <a href={`tel:${phoneTel}`}>{phoneDisplay}</a>
                        </div>
                      </div>
                    </div>
                    <div className="contact-item">
                      <div>
                        <div className="contact-label">Email</div>
                        <div className="contact-value">
                          <a href={`mailto:${email}`}>{email}</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="no-results"
            id="noResults"
            style={{ display: filteredBranches.length === 0 ? 'block' : 'none' }}
          >
            No branches found matching your search.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Branches;