import { useState, useEffect } from 'react';
import { businessAPI } from '../services/api';
import BusinessCard from '../components/BusinessCard';
import './BusinessList.css';

const BusinessList = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      // Default location: Bhopal coordinates
      const response = await businessAPI.getNearby(23.2599, 77.4126, 5000);
      setBusinesses(response.data);
    } catch (err) {
      setError('Failed to load businesses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await businessAPI.getNearby(
              position.coords.latitude,
              position.coords.longitude,
              5000
            );
            setBusinesses(response.data);
          } catch (err) {
            setError('Failed to load nearby businesses');
          }
        },
        () => setError('Location access denied')
      );
    }
  };

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || business.category === category;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <div className="loading">Loading businesses...</div>;

  return (
    <div className="business-list-page">
      <div className="search-section">
        <h1>Find Local Restaurants</h1>
        <div className="search-controls">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="all">All Categories</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Cafe">Cafe</option>
            <option value="Fast Food">Fast Food</option>
          </select>
          <button onClick={getUserLocation} className="location-btn">
            📍 Use My Location
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="business-grid">
        {filteredBusinesses.length > 0 ? (
          filteredBusinesses.map(business => (
            <BusinessCard key={business._id} business={business} />
          ))
        ) : (
          <p className="no-results">No businesses found</p>
        )}
      </div>
    </div>
  );
};

export default BusinessList;
