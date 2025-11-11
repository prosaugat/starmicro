import React from 'react';

const Branches = () => {
  // Main offices (Head + Province)
  const mainOffices = [
    {
      province: 'Bagmati',
      district: 'Kathmandu',
      location: 'Durbarmarg',
      address: 'Durbarmarg-01, Kathmandu',
      phone: '01-5350859, 01-5350860',
    },
    {
      province: 'Madesh',
      district: 'Dhanusha',
      location: 'Janakpur',
      address: 'Bhanuchowk-01, Janakpur',
      phone: '041-591453',
    },
  ];

  // Sub-branches
  const subBranches = [
    { province: 'Bagmati', district: 'Bharatpur', subBranch: 'Chitwan', address: 'Geetanagar-06, Bharatpur, Chitwan', contact: 'Prakash Baral', phone: '9802356708' },
    { province: 'Bagmati', district: 'Sindhuli', subBranch: 'Sindhuli', address: 'Kamalamai-06, 2 no bazar, Sindhuli', contact: 'Asmita Ghising', phone: '9802356726' },
    { province: 'Bagmati', district: 'Nuwakot', subBranch: 'Trishuli', address: 'Bidur-4, Nuwakot', contact: 'Samjhana Dawadi', phone: '9802356527' },
    { province: 'Lumbini', district: 'Rupandehi', subBranch: 'Butwal', address: 'Kalikanagar-09, Butwal', contact: 'Yubraj Neupane', phone: '9802356528' },
    { province: 'Lumbini', district: 'Dang', subBranch: 'Tulsipur', address: 'Tulsipur Sub-Metropolitan Ward 5', contact: 'Bishal Pokhrel', phone: '9802356721' },
    { province: 'Lumbini', district: 'Banke', subBranch: 'Nepalgunj', address: 'Nepalgunj-18,Banke', contact: 'Rabinnath Tiwari', phone: '9802356709' },
    { province: 'Karnali', district: 'Surkhet', subBranch: 'surkhet', address: 'Birendranagar-6, Surket', contact: 'Chandra Thapa', phone: '9802356526' },
    { province: 'Koshi', district: 'Morang', subBranch: 'Biratnagar', address: 'Biratnagar Nagarpalika Ward 7', contact: 'Bikash Niraula', phone: '9802397896' },
    { province: 'Koshi', district: 'Okhaldhunga', subBranch: 'Okhaldhunga', address: 'Siddhicharan nagarpalika Ward 12', contact: 'Niraj Khatri', phone: '9802356609' },
    { province: 'Koshi', district: 'Jhapa', subBranch: 'Dhulabari', address: 'Mechinagar Nagarpalika Ward 10', contact: 'Bal Krishna Subedi', phone: '9802356725' },
    { province: 'Koshi', district: 'Jhapa', subBranch: 'Damak', address: 'Damak-05', contact: 'Ganesh Khatri', phone: '9802375383' },
    { province: 'Sudarpaschim', district: 'Kanchanpur', subBranch: 'Mahendranagar', address: 'Bhimdhatta-04, Mahendranagar', contact: 'Yogesh Chand', phone: '9802356604' },
    { province: 'Sudarpaschim', district: 'Kailali', subBranch: 'Tikapur', address: 'Tikapur-01, Kailali', contact: 'Mohit Bhattarai', phone: '9802356728' },
    { province: 'Sudarpaschim', district: 'Kailali', subBranch: 'Dhangadhi', address: 'Dhangadhi-03, Chauraha', contact: 'Muna Ghimire', phone: '9802356602' },
    { province: 'Madesh', district: 'Mahottari', subBranch: 'Bardibas', address: 'Bardibas yatayat-1, Mahottari', contact: 'Bimal Kumar Sah', phone: '9802356524' },
    { province: 'Madesh', district: 'Parsa', subBranch: 'Birgunj', address: 'Yatayat Road-13, Birgunj', contact: 'Deepak Amtya', phone: '9802356709' },
    { province: 'Madesh', district: 'Siraha', subBranch: 'Golbazar', address: 'Golbazar-04, Siraha', contact: '', phone: '' },
    { province: 'Madesh', district: 'Saptari', subBranch: 'Rajbiraj', address: 'Rajbiraj Nagarpalika Ward 9', contact: 'Uday Chandra Thakur', phone: '9802356608' },
    { province: 'Madesh', district: 'Rautahat', subBranch: 'Rautahat', address: 'Chandrapur-4, Rautahat', contact: 'Rupesh Kumar Jha', phone: '9802356525' },
    { province: 'Madesh', district: 'Sarlahi', subBranch: 'Lalbhandi', address: 'Lalbandi-7, Sarlahi', contact: 'Susan Prasad Lamichhane', phone: '9802356518' },
    { province: 'Madesh', district: 'Sarlahi', subBranch: 'Hariwon', address: 'Hariwan -11, sarlahi', contact: 'Khem Raj Dahal', phone: '9802356722' },
    { province: 'Gandaki', district: 'Kaski', subBranch: 'Pokhara', address: 'Newroad-08, Pokhara', contact: 'Sudarshan Pokhrel', phone: '9802356603' },
  ];

  return (
    <div className="branches-container" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Our Branches</h2>

      <h3 style={{ marginTop: '90px' }}>Main Offices</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={tableHeaderStyle}>Province</th>
            <th style={tableHeaderStyle}>District</th>
            <th style={tableHeaderStyle}>Location</th>
            <th style={tableHeaderStyle}>Address</th>
            <th style={tableHeaderStyle}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {mainOffices.map((office, index) => (
            <tr key={index} style={tableRowStyle}>
              <td style={tableCellStyle}>{office.province}</td>
              <td style={tableCellStyle}>{office.district}</td>
              <td style={tableCellStyle}>{office.location}</td>
              <td style={tableCellStyle}>{office.address}</td>
              <td style={tableCellStyle}>{office.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Sub-Branches</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={tableHeaderStyle}>Province</th>
            <th style={tableHeaderStyle}>District</th>
            <th style={tableHeaderStyle}>Sub-Branch</th>
            <th style={tableHeaderStyle}>Address</th>
            <th style={tableHeaderStyle}>Contact Person</th>
            <th style={tableHeaderStyle}>Phone</th>
          </tr>
        </thead>
        <tbody>
          {subBranches.map((branch, index) => (
            <tr key={index} style={tableRowStyle}>
              <td style={tableCellStyle}>{branch.province}</td>
              <td style={tableCellStyle}>{branch.district}</td>
              <td style={tableCellStyle}>{branch.subBranch}</td>
              <td style={tableCellStyle}>{branch.address}</td>
              <td style={tableCellStyle}>{branch.contact || '—'}</td>
              <td style={tableCellStyle}>{branch.phone || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Reusable inline styles
const tableHeaderStyle = {
  padding: '12px',
  textAlign: 'left',
  borderBottom: '2px solid #ddd',
  fontWeight: 'bold',
};

const tableRowStyle = {
  borderBottom: '1px solid #ddd',
};

const tableCellStyle = {
  padding: '10px 12px',
};

export default Branches;