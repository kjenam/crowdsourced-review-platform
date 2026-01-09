import { useNavigate } from 'react-router-dom';
import './BusinessCard.css';

const BusinessCard = ({ business }) => {
  const navigate = useNavigate();

  const getPhotoUrl = () => {
    if (business.photoReference) {
      return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${business.photoReference}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`;
    }
    return 'https://via.placeholder.com/400x300?text=No+Image';
  };

  return (
    <div className="business-card" onClick={() => navigate(`/business/${business._id}`)}>
      <img src={getPhotoUrl()} alt={business.name} className="business-image" />
      <div className="business-info">
        <h3>{business.name}</h3>
        <p className="business-category">{business.category}</p>
        <p className="business-address">{business.address}</p>
        <div className="business-rating">
          <span className="rating-stars">★ {business.averageRating.toFixed(1)}</span>
          <span className="review-count">({business.totalReviews} reviews)</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
