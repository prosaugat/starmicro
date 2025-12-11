// src/views/Dashboard.jsx
import React from 'react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Claims', value: '2', icon: 'fa-exclamation-circle', color: 'bg-warning' },
    { title: 'Blog Posts', value: '2', icon: 'fa-file-alt', color: 'bg-primary' },
    { title: 'Downloads', value: '2', icon: 'fa-download', color: 'bg-success' },
    { title: 'Active Popups', value: '1', icon: 'fa-bell', color: 'bg-info' },
  ];

  const activity = [
    { msg: 'New claim submitted: CLM-2082-002', time: '2 hours ago' },
    { msg: 'Blog post published: Annual Report 2024', time: '1 day ago' },
    { msg: 'New download file uploaded', time: '2 days ago' },
  ];

  return (
    <div className="container-fluid py-4">
      <div className="row g-4 mb-4">
        {stats.map((stat, i) => (
          <div className="col-md-6 col-lg-3" key={i}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex align-items-center">
                <div className={`p-3 rounded me-3 ${stat.color} text-white`}>
                  <i className={`fas ${stat.icon}`}></i>
                </div>
                <div>
                  <h6 className="text-muted mb-1">{stat.title}</h6>
                  <h5 className="mb-0">{stat.value}</h5>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h5 className="mb-0">Recent Activity</h5>
        </div>
        <ul className="list-group list-group-flush">
          {activity.map((item, i) => (
            <li className="list-group-item d-flex justify-content-between" key={i}>
              <span>{item.msg}</span>
              <small className="text-muted">{item.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;