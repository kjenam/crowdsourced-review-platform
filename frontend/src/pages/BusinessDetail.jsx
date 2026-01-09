import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { businessAPI } from '../services/api';
import ReviewForm from '../components/ReviewForm';
import { useAuth } from '../context/AuthContext';
import './BusinessDetail.css';

const BusinessDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [business, setBusiness] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBusinessDetails();
  }, [id]);

  const fetchBusinessDetails = async () => {
    try {
      setLoading(true);
      const response = await businessAPI.getById(id);
      setBusiness(response.data.business);
      setReviews(response.data.reviews);
    } catch (err) {
      setError('Failed to load business details');
    } finally {
      setLoading(false);
    }
  };

  const getPhotoUrl = () => {
    if (business?.photoReference) {
      return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=${business.photoReference}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`;
    }
    return 'https://via.placeholder.com/800x400?text=No+Image';
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!business) return <div>Business not found</div>;

  return (
    <div className="business-detail-page">
      <div className="business-header">
        <img src={getPhotoUrl()} alt={business.name} className="business-hero-image" />
        <div className="business-header-info">
          <h1>{business.name}</h1>
          <p className="business-category">{business.category}</p>
          <p className="business-address">📍 {business.address}</p>
          {business.phoneNumber && <p className="business-phone">📞 {business.phoneNumber}</p>}
          <div className="business-rating-large">
            <span className="rating-stars">★ {business.averageRating.toFixed(1)}</span>
            <span className="review-count">({business.totalReviews} reviews)</span>
          </div>
        </div>
      </div>

      <div className="business-content">
        <div className="reviews-section">
          <h2>Customer Reviews</h2>
          {reviews.length > 0 ? (
            <div className="reviews-list">
              {reviews.map(review => (
                <div key={review._id} className="review-card">
                  <div className="review-header">
                    <strong>{review.user.name}</strong>
                    <span className="review-date">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="review-ratings">
                    <span>Quality: {'★'.repeat(review.rating.quality)}</span>
                    <span>Service: {'★'.repeat(review.rating.service)}</span>
                    <span>Value: {'★'.repeat(review.rating.value)}</span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No reviews yet. Be the first to review!</p>
          )}
        </div>

        <div className="review-form-section">
          {user ? (
            <ReviewForm businessId={id} onSuccess={fetchBusinessDetails} />
          ) : (
            <div className="login-prompt">
              <p>Please login to submit a review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusinessDetail;
