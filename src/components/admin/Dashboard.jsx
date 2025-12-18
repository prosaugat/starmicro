// src/views/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import Footer from './footer/Footer';
import { getDashboardStats, getEmailActivity, getRecentActivity } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalClaims: 0,
    totalMessages: 0,
    blogPosts: 0,
    downloads: 0,
    activePopups: 0,
  });
  const [activity, setActivity] = useState([]);
  const [emailActivity, setEmailActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, activityRes,emailRes] = await Promise.all([
          getDashboardStats(),
          getRecentActivity(),
          getEmailActivity()
        ]);
        setStats(statsRes);
        setActivity(activityRes);
        setEmailActivity(emailRes);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    {
      title: 'Total Claims',
      value: stats.totalClaims,
      icon: 'fa-exclamation-circle',
      color: 'bg-warning',
      subtitle: stats.totalClaims > 0 ? `${stats.totalClaims} submitted` : 'No claims yet',
    },
   
    {
      title: 'Blog Posts',
      value: stats.blogPosts,
      icon: 'fa-file-alt',
      color: 'bg-primary',
      subtitle: stats.blogPosts > 0 ? `${stats.blogPosts} published` : 'No posts yet',
    },
    {
      title: 'Downloads',
      value: stats.downloads,
      icon: 'fa-download',
      color: 'bg-success',
      subtitle: 'Policy docs & forms',
    },
    {
      title: 'Active Popups',
      value: stats.activePopups,
      icon: 'fa-bell',
      color: 'bg-info',
      subtitle: stats.activePopups > 0 ? 'Currently live' : 'None active',
    },
     {
      title: 'Total Messages Received',
      value: stats.totalMessages,
      icon: 'fa-message',
      color: 'bg-warning',
      subtitle: stats.totalMessages > 0 ? `${stats.totalMessages} submitted` : 'No claims yet',
    },
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'claim': return 'fa-exclamation-triangle text-warning';
      case 'blog': return 'fa-file-alt text-primary';
      case 'download': return 'fa-file-download text-success';
      case 'popup': return 'fa-bell text-info';
      default: return 'fa-info-circle text-muted';
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-4 d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4 d-flex flex-column min-vh-100">
      <div className="row g-4 mb-4">
        {statCards.map((stat, i) => (
          <div className="col-12 col-md-6 col-lg-3" key={i}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex align-items-center">
                <div className={`p-3 rounded me-3 ${stat.color} text-white`}>
                  <i className={`fas ${stat.icon} fa-lg`}></i>
                </div>
                <div>
                  <h6 className="text-muted mb-1">{stat.title}</h6>
                  <h5 className="mb-1">{stat.value}</h5>
                  <small className="text-muted">{stat.subtitle}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm flex-grow-1 mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">Recent Email Activity</h5>
        </div>
        <ul className="list-group list-group-flush">
          {emailActivity.length > 0 ? (
            emailActivity.map((item) => (
              <li className="list-group-item d-flex justify-content-between align-items-start" key={item.id}>
                <div className="d-flex align-items-start gap-2">
                  <i className={`fas ${getTypeIcon(item.type)} mt-1`}></i>
                  <span>{item.msg}</span>
                </div>
                <small className="text-muted">{item.time}</small>
              </li>
            ))
          ) : (
            <li className="list-group-item text-center text-muted">No new  Emails</li>
          )}
        </ul>
      </div>

      <div className="card shadow-sm flex-grow-1 mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">Recent Activity</h5>
        </div>
        <ul className="list-group list-group-flush">
          {activity.length > 0 ? (
            activity.map((item) => (
              <li className="list-group-item d-flex justify-content-between align-items-start" key={item.id}>
                <div className="d-flex align-items-start gap-2">
                  <i className={`fas ${getTypeIcon(item.type)} mt-1`}></i>
                  <span>{item.msg}</span>
                </div>
                <small className="text-muted">{item.time}</small>
              </li>
            ))
          ) : (
            <li className="list-group-item text-center text-muted">No recent activity</li>
          )}
        </ul>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;