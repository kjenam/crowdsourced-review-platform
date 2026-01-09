import express from 'express';
import Review from '../models/Review.js';
import Business from '../models/Business.js';
import { authenticate, isAdmin } from '../middleware/Auth.js';

const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  try {
    const { businessId, rating, comment } = req.body;
    
    const review = new Review({
      business: businessId,
      user: req.user._id,
      rating,
      comment
    });
    
    await review.save();
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/pending', authenticate, isAdmin, async (req, res) => {
  try {
    const reviews = await Review.find({ status: 'pending' })
      .populate('business', 'name')
      .populate('user', 'name email')
      .sort('-createdAt');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/approve', authenticate, isAdmin, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );

    // Update business average rating
    const allReviews = await Review.find({ business: review.business, status: 'approved' });
    const avgRating = allReviews.reduce((acc, r) => {
      return acc + (r.rating.quality + r.rating.service + r.rating.value) / 3;
    }, 0) / allReviews.length;

    await Business.findByIdAndUpdate(review.business, {
      averageRating: avgRating,
      totalReviews: allReviews.length
    });

    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/reject', authenticate, isAdmin, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
