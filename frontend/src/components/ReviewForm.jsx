import { useState } from 'react';
import { reviewAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './ReviewForm.css';

const ReviewForm = ({ businessId, onSuccess }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    quality: 5,
    service: 5,
    value: 5,
    comment: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Please login to submit a review');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await reviewAPI.create({
        businessId,
        rating: {
          quality: formData.quality,
          service: formData.service,
          value: formData.value
        },
        comment: formData.comment
      });
      
      setFormData({ quality: 5, service: 5, value: 5, comment: '' });
      onSuccess?.();
      alert('Review submitted! Waiting for admin approval.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <h3>Write a Review</h3>
      {error && <div className="error-message">{error}</div>}
      
      <div className="rating-inputs">
        <div className="rating-group">
          <label>Quality: {formData.quality}</label>
          <input
            type="range"
            min="1"
            max="5"
            value={formData.quality}
            onChange={(e) => setFormData({ ...formData, quality: parseInt(e.target.value) })}
          />
        </div>
        
        <div className="rating-group">
          <label>Service: {formData.service}</label>
          <input
            type="range"
            min="1"
            max="5"
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: parseInt(e.target.value) })}
          />
        </div>
        
        <div className="rating-group">
          <label>Value: {formData.value}</label>
          <input
            type="range"
            min="1"
            max="5"
            value={formData.value}
            onChange={(e) => setFormData({ ...formData, value: parseInt(e.target.value) })}
          />
        </div>
      </div>

      <textarea
        placeholder="Share your experience..."
        value={formData.comment}
        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
        required
        rows="4"
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
};

export default ReviewForm;
