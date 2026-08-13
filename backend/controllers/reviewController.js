const Review = require('../models/Review');
const Place = require('../models/Place');

// @desc    Get reviews for a place
// @route   GET /api/v1/reviews/:placeId
// @access  Public
const getReviewsByPlace = async (req, res) => {
  try {
    const { placeId } = req.params;
    const reviews = await Review.find({ placeId: placeId.toLowerCase() }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching reviews', error: error.message });
  }
};

// @desc    Create a review for a place
// @route   POST /api/v1/reviews
// @access  Private
const createReview = async (req, res) => {
  try {
    const { placeId, rating, reviewText, tags } = req.body;

    if (!placeId || !rating || !reviewText) {
      return res.status(400).json({ success: false, message: 'Place ID, rating, and review text are required' });
    }

    const review = await Review.create({
      placeId: placeId.toLowerCase(),
      userId: req.user._id,
      userName: req.user.fullName,
      rating: Number(rating),
      reviewText,
      tags: tags || [],
    });

    // Update place average rating
    const allReviews = await Review.find({ placeId: placeId.toLowerCase() });
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Place.findOneAndUpdate({ placeId: placeId.toLowerCase() }, { rating: Number(avgRating.toFixed(1)) });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error submitting review', error: error.message });
  }
};

module.exports = { getReviewsByPlace, createReview };
