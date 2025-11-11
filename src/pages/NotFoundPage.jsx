import React from 'react'

// pages/NotFoundPage.jsx (or wherever you place it)
const NotFoundPage = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' , marginTop: '90px' }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      {/* Optionally add a link back to the homepage */}
      {/* <Link to="/">Go back to Home</Link> */}
    </div>
  );
};

export default NotFoundPage;
