import { useState, useEffect } from 'react';
import { reviewAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [pendingReviews, setPendingReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPendingReviews();
  }, []);

  const fetchPendingReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewAPI.getPending();
      setPendingReviews(response.data);
    } catch (err) {
      setError('Failed to load pending reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await reviewAPI.approve(id);
      setPendingReviews(pendingReviews.filter(review => review._id !== id));
    } catch (err) {
      alert('Failed to approve review');
    }
  };

  const handleReject = async (id) => {
    try {
      await reviewAPI.reject(id);
      setPendingReviews(pendingReviews.filter(review => review._id !== id));
    } catch (err) {
      alert('Failed to reject review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <h2>Pending Reviews ({pendingReviews.length})</h2>

      {error && <div className="error-message">{error}</div>}

      {pendingReviews.length > 0 ? (
        <div className="pending-reviews-list">
          {pendingReviews.map(review => (
            <div key={review._id} className="admin-review-card">
              <div className="review-info">
                <h3>{review.business.name}</h3>
                <p className="reviewer">By: {review.user.name} ({review.user.email})</p>
                <div className="review-ratings">
                  <span>Quality: {'★'.repeat(review.rating.quality)}</span>
                  <span>Service: {'★'.repeat(review.rating.service)}</span>
                  <span>Value: {'★'.repeat(review.rating.value)}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <p className="review-date">
                  Submitted: {new Date(review.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="review-actions">
                <button 
                  className="approve-btn" 
                  onClick={() => handleApprove(review._id)}
                >
                  ✓ Approve
                </button>
                <button 
                  className="reject-btn" 
                  onClick={() => handleReject(review._id)}
                >
                  ✗ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-pending">No pending reviews</p>
      )}
    </div>
  );
};

export default AdminDashboard;
