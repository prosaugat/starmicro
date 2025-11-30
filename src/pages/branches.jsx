import React, { useState } from 'react';
import '../styles/pages/branches.css';
import HeroSection from '../components/HeroSection';

// Helper: Infer province from district (basic mapping)
const getProvinceFromDistrict = (district) => {
  const mapping = {
    'Sunsari': 'Koshi',
    'Parasi': 'Lumbini',
    'Palpa': 'Lumbini',
    'Banke': 'Lumbini',
    'Bhaktapur': 'Bagmati',
    'Lalitpur': 'Bagmati',
    'Kathmandu': 'Bagmati',
    'Kaski': 'Gandaki',
    'Kailali': 'Sudarpaschim',
    'Kanchanpur': 'Sudarpaschim',
    'Surkhet': 'Karnali',
    'Dang': 'Lumbini',
    'Rupandehi': 'Lumbini',
    'Sarlahi': 'Madesh',
    'Dhanusha': 'Madesh',
    'Jhapa': 'Koshi',
    'Morang': 'Koshi',
    'Okhaldhunga': 'Koshi',
  };
  return mapping[district] || 'Unknown';
};

const Branches = () => {
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // === DATA ===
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

  const tpCountersRaw = [
    { sno: 1, province: "Madesh", district: "Sarlahi", subBranch: "Malangwa", address: "Kabilasi-09, Sarlahi", contactPerson: "Bal Govinda Yadav", ncell: "" },
    { sno: 2, province: "Koshi", district: "Jhapa", subBranch: "Birtamode", address: "Birtamod na pa ward no 3, Jhapa", contactPerson: "Bikram Raut", ncell: "" },
    { sno: 3, province: "", district: "Sunsari", subBranch: "Itahari", address: "Itahari 10, Sambhidan Chowk", contactPerson: "Sudip Regmi", ncell: "9802356651" },
    { sno: 4, province: "Lumbini", district: "Kapilvastu", subBranch: "Taulihawa", address: "Kapilvastu Taulihawa Ward No 1 Kalikatole", contactPerson: "Rahul Pandey", ncell: "" },
    { sno: 5, province: "", district: "Parasi", subBranch: "Parasi", address: "Ramgram Municipality 4", contactPerson: "Sudip Pandey", ncell: "" },
    { sno: 6, province: "", district: "Palpa", subBranch: "Palpa", address: "Tansen 7, Bartung Palpa", contactPerson: "Manju Gaire", ncell: "" },
    { sno: 7, province: "", district: "Rupandehi", subBranch: "Bhairawaha", address: "Siddharthanagar Nagarpalika Ward 9", contactPerson: "Laxmi Kumari Chaudhary", ncell: "9802356605" },
    { sno: 8, province: "Bagmati", district: "Kathmandu", subBranch: "Sanobharyan", address: "Yatayat Sanobharyan", contactPerson: "Bishnu Gharti Magar", ncell: "9802356523" },
    { sno: 9, province: "Bagmati", district: "", subBranch: "Gurjudhara", address: "Yatayat Gurujudhara", contactPerson: "Sunil Achhami", ncell: "" },
    { sno: 10, province: "Bagmati", district: "Bhaktapur", subBranch: "Sallaghari", address: "Yatayat Sallaghari", contactPerson: "Anish Sakiju", ncell: "9802356521" },
    { sno: 11, province: "Bagmati", district: "Lalitpur", subBranch: "Satdobato", address: "Yatayat Ekantakuna", contactPerson: "Sunita Asthani", ncell: "980-2356522" },
    { sno: 12, province: "Gandaki", district: "Kaski", subBranch: "Pokhara", address: "Pokhara-09", contactPerson: "Goma Sharma Pathak", ncell: "9802375386" },
    { sno: 13, province: "Sudarpaschim", district: "Kailali", subBranch: "Dhangadhi", address: "Dhangadhi-05", contactPerson: "Rekha Rawal", ncell: "9802375391" },
    { sno: 14, province: "Karnali", district: "Surkhet", subBranch: "Surkhet", address: "Birendranagar-7, Surkhet", contactPerson: "Arman Khatri", ncell: "" },
    { sno: 15, province: "Lumbini", district: "Rupandehi", subBranch: "Butwal", address: "Butwal-13, Belbas", contactPerson: "Samjhana Gautam", ncell: "" },
    { sno: 16, province: "Lumbini", district: "Dang", subBranch: "Tulsipur", address: "Tulsipur-6", contactPerson: "Aliza Budhathoki", ncell: "" },
    { sno: 16.1, province: "Lumbini", district: "Dang", subBranch: "Lamahi", address: "Lamahi-05, Dang", contactPerson: "Anilnath Yogi", ncell: "9802375389" },
    { sno: 17, province: "", district: "Banke", subBranch: "Nepalgunj", address: "Nepalgunj-10", contactPerson: "Kriti Banjara", ncell: "" },
    { sno: 18, province: "Bagmati", district: "Bharatpur", subBranch: "Chitwan", address: "Bharatpur-10", contactPerson: "Sameer Thapa Magar", ncell: "" },
    { sno: 19, province: "Madesh", district: "", subBranch: "Lahan", address: "Lahan Yatayat-08", contactPerson: "Ram Kumar Yadav", ncell: "9802356606" },
    { sno: 20, province: "Madesh", district: "Dhanusha", subBranch: "Janakpur", address: "Janakpurdham - 14, Mujheliya, Dhanusha", contactPerson: "Ravi Kumar Thakur", ncell: "" }
  ];

  const normalizedTpCounters = tpCountersRaw.map(tp => {
    let province = tp.province || '';
    if (!province && tp.district) {
      province = getProvinceFromDistrict(tp.district);
    }
    return {
      province,
      district: tp.district || 'N/A',
      subBranch: tp.subBranch,
      address: tp.address,
      contact: tp.contactPerson || 'N/A',
      phone: tp.ncell || 'N/A',
      type: 'tp'
    };
  });

  const allBranches = [...mainOffices, ...subBranches, ...normalizedTpCounters];
  const provinces = [...new Set(allBranches.map(b => b.province).filter(p => p && p !== 'Unknown'))].sort();

  // === FILTERING ===
  const filteredBranches = allBranches.filter(branch => {
    const matchesProvince = selectedProvince === 'all' || branch.province === selectedProvince;
    const matchesSearch =
      (branch.district && branch.district.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (branch.address && branch.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (branch.subBranch && branch.subBranch.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (branch.contact && branch.contact.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (branch.location && branch.location.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesProvince && matchesSearch;
  });

  const mainAndSubBranches = filteredBranches.filter(b => b.type !== 'tp');
  const tpCounters = filteredBranches.filter(b => b.type === 'tp');

  // === UTILITIES ===
  const generateEmail = (branch) => {
    let name = '';
    if (branch.type === 'main') name = branch.location;
    else if (branch.type === 'tp') name = `tp-${branch.subBranch}`;
    else name = branch.subBranch;
    return `${name.toLowerCase().replace(/\s+/g, '')}@starmicro.com.np`;
  };

  const getPhoneDetails = (phoneStr) => {
    if (!phoneStr || phoneStr === 'N/A') return { display: 'N/A', tel: '' };
    const clean = phoneStr.replace(/\D/g, '');
    const tel = clean.length >= 10 ? `+977${clean}` : '';
    return { display: phoneStr, tel };
  };

  // === RENDER BRANCH CARD (Reusable) ===
  const renderBranchCard = (branch, index, isTp = false) => {
    const branchName = isTp
      ? `${branch.subBranch} (TP Counter)`
      : branch.type === 'main'
      ? `${branch.location} Office`
      : `${branch.subBranch} Branch`;

    const contactPerson = isTp
      ? branch.contact || 'N/A'
      : branch.type === 'main'
      ? 'Branch Manager'
      : branch.contact || 'N/A';

    const email = generateEmail(branch);
    const { display: phoneDisplay, tel: phoneTel } = getPhoneDetails(branch.phone);
    const badgeBg = isTp ? 'bg-secondary' : 'bg-info';

    return (
      <div key={index} className="branch-card">
        <div className="branch-content">
          <span className={`branch-province badge ${badgeBg} text-dark`}>
            {branch.province || 'Unknown'}
          </span>
          <h2 className="branch-district">{branch.district}</h2>
          <h3 className="branch-name">{branchName}</h3>
          <p className="branch-address">{branch.address}</p>
        </div>
        <div className="contact-info">
          <div className="contact-title">Contact Details</div>
          <div className="contact-item">
            <div className="contact-label">Contact Person</div>
            <div className="contact-value">{contactPerson}</div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Phone</div>
            <div className="contact-value">
              {phoneTel ? <a href={`tel:${phoneTel}`}>{phoneDisplay}</a> : phoneDisplay}
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Email</div>
            <div className="contact-value">
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-light">
      {/* HEADER */}
      <header className="bg-white shadow-sm py-3">
        <div className="container d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded-circle d-flex justify-content-center align-items-center"
              style={{ width: 40, height: 40, background: 'linear-gradient(90deg,#0d6efd,#20c997)' }}
            >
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

      {/* HERO */}
      <HeroSection
        title="Our Branch & TP Counter Network Across Nepal"
        subtitle="Serving communities throughout Nepal with accessible microinsurance solutions. Find your nearest branch or TP counter today."
        backgroundColor="#e6a600"
        minHeight="300px"
      />

      {/* SEARCH & FILTER */}
      <section className="bg-white py-4 shadow-sm">
        <div className="container">
          <div className="row gy-3 align-items-center">
            <div className="col-md-8 d-flex gap-3">
              <select
                className="form-select py-2"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
              >
                <option value="all">All Provinces</option>
                {provinces.map((province, idx) => (
                  <option key={idx} value={province}>{province}</option>
                ))}
              </select>
              <input
                type="text"
                className="form-control py-2"
                placeholder="Search by district, address, or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-4 text-md-end text-muted fw-semibold">
              {filteredBranches.length} locations found
            </div>
          </div>
        </div>
      </section>

      {/* BRANCHES & TP COUNTERS */}
      <section className="py-5">
        <div className="container branches-container">
          {/* BRANCHES (Main + Sub) */}
          {mainAndSubBranches.length > 0 && (
            <>
              <div className="branches-header mb-4">
                <h2 className="h4">Branches</h2>
                <p className="branches-count">
                 Showing {mainAndSubBranches.length} {mainAndSubBranches.length === 1 ? 'branch' : 'branches'}
                </p>
              </div>
              <div className="branches-grid">
                {mainAndSubBranches.map((branch, i) => renderBranchCard(branch, i, false))}
              </div>
            </>
          )}

          {/* TP COUNTERS — NEW SECTION, NEW ROW */}
          {tpCounters.length > 0 && (
            <>
              <div className="branches-header mb-4 mt-5 pt-4 border-top">
                <h2 className="h4">Extension Counters</h2>
                <p className="branches-count">
                  Showing {tpCounters.length} Extension Counters{tpCounters.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="branches-grid">
                {tpCounters.map((branch, i) => renderBranchCard(branch, i, true))}
              </div>
            </>
          )}

          {/* NO RESULTS */}
          {filteredBranches.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No branches or TP counters found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Branches;