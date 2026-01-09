import express from 'express';
import axios from 'axios';
import Business from '../models/Business.js';
import Review from '../models/Review.js';

const router = express.Router();

router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
      {
        params: {
          location: `${lat},${lng}`,
          radius,
          type: 'restaurant',
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    const businesses = await Promise.all(
      response.data.results.slice(0, 20).map(async (place) => {
        let business = await Business.findOne({ placeId: place.place_id });
        
        if (!business) {
          business = new Business({
            placeId: place.place_id,
            name: place.name,
            category: 'Restaurant',
            address: place.vicinity,
            location: {
              lat: place.geometry.location.lat,
              lng: place.geometry.location.lng
            },
            phoneNumber: place.formatted_phone_number,
            photoReference: place.photos?.[0]?.photo_reference
          });
          await business.save();
        }

        return business;
      })
    );

    res.json(businesses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const business = await Business.findById(req.params.id);
    const reviews = await Review.find({ business: req.params.id, status: 'approved' })
      .populate('user', 'name')
      .sort('-createdAt');
    
    res.json({ business, reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/photo/:photoReference', async (req, res) => {
  try {
    const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${req.params.photoReference}&key=${process.env.GOOGLE_MAPS_API_KEY}`;
    res.json({ photoUrl });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
