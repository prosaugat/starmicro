// src/admin/pages/ManageClaims.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageClaims = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState({});

  // Fetch claims from backend
  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const res = await axios.get('/api/admin/claims', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
        });
        setClaims(res.data);
      } catch (err) {
        setError('Failed to load claims');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  const handleStatusChange = async (claimId, newStatus) => {
    try {
      await axios.patch(`/api/admin/claims/${claimId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` } }
      );

      // Optimistically update UI
      setClaims(claims.map(claim => 
        claim.id === claimId ? { ...claim, status: newStatus } : claim
      ));

      // Optional: Send email to customer
      alert(`Status updated to "${newStatus}". Notification sent.`);
    } catch (err) {
      alert('Failed to update status');
      console.error(err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  if (loading) return <div className="text-center py-5">Loading claims...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="manage-claims">
      <h2 className="mb-4">Manage Claims</h2>

      {/* Claims Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Policy #</th>
              <th>Insured Name</th>
              <th>Date of Loss</th>
              <th>Cause</th>
              <th>Amount (NPR)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr key={claim.id}>
                <td>{claim.policynumber}</td>
                <td>{claim.insuredname}</td>
                <td>{formatDate(claim.dateofloss)}</td>
                <td>{claim.causeofloss}</td>
                <td>{claim.claimamount ? `₨ ${Number(claim.claimamount).toLocaleString()}` : '—'}</td>
                <td>
                  <span className={`badge ${
                    claim.status === 'Approved' ? 'bg-success' :
                    claim.status === 'Rejected' ? 'bg-danger' :
                    'bg-warning text-dark'
                  }`}>
                    {claim.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => setSelectedClaim(claim)}
                  >
                    View
                  </button>
                  {claim.status !== 'Approved' && claim.status !== 'Rejected' && (
                    <div className="dropdown d-inline">
                      <button
                        className="btn btn-sm btn-outline-secondary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                      >
                        Update Status
                      </button>
                      <ul className="dropdown-menu">
                        <li>
                          <button
                            className="dropdown-item"
                            onClick={() => handleStatusChange(claim.id, 'In Review')}
                          >
                            In Review
                          </button>
                        </li>
                        <li>
                          <button
                            className="dropdown-item text-success"
                            onClick={() => handleStatusChange(claim.id, 'Approved')}
                          >
                            Approve
                          </button>
                        </li>
                        <li>
                          <button
                            className="dropdown-item text-danger"
                            onClick={() => handleStatusChange(claim.id, 'Rejected')}
                          >
                            Reject
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Claim Detail Modal */}
      {selectedClaim && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Claim Details — #{selectedClaim.id}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedClaim(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <p><strong>Policy Number:</strong> {selectedClaim.policynumber}</p>
                    <p><strong>Insured Name:</strong> {selectedClaim.insuredname}</p>
                    <p><strong>Email:</strong> {selectedClaim.email || '—'}</p>
                    <p><strong>Phone:</strong> {selectedClaim.phonenumber}</p>
                    <p><strong>Contact Person:</strong> {selectedClaim.contactperson || '—'}</p>
                  </div>
                  <div className="col-md-6">
                    <p><strong>Date of Loss:</strong> {formatDate(selectedClaim.dateofloss)}</p>
                    <p><strong>Place of Loss:</strong> {selectedClaim.placeofloss}</p>
                    <p><strong>Cause:</strong> {selectedClaim.causeofloss}</p>
                    <p><strong>Claim Amount:</strong> {selectedClaim.claimamount ? `₨ ${Number(selectedClaim.claimamount).toLocaleString()}` : '—'}</p>
                    <p><strong>Status:</strong> {selectedClaim.status}</p>
                  </div>
                </div>
                <hr />
                <p><strong>Message:</strong></p>
                <p className="text-muted">{selectedClaim.message || 'No additional details.'}</p>

                {selectedClaim.file_path && (
                  <div className="mt-3">
                    <strong>Supporting Document:</strong>
                    <div className="mt-2">
                      <a
                        href={`/api/files/${selectedClaim.file_id}`} // or full URL
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-secondary"
                      >
                        <i className="fas fa-download me-1"></i>
                        Download File
                      </a>
                      <small className="d-block mt-1 text-muted">
                        {selectedClaim.original_filename}
                      </small>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedClaim(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageClaims;