import React from 'react';

const Milestones = () => {
  const milestones = [
    { label: 'Total Business', value: '18 Cr. +' },
    { label: 'Number of Policies', value: '86,000+' },
    { label: 'Claim Paid', value: '1 Cr. +' },
    { label: 'Agents', value: '45' },
    { label: 'Branches', value: '40 +' }
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="h3">Notable Milestones</h2>
        </div>
        <div className="row text-center g-4">
          {milestones.map((item, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-2">
              <div className="fw-bold display-6 text-primary">{item.value}</div>
              <div className="small mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Milestones;