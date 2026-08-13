const express = require('express');
const router = express.Router();
const { getReviewsByPlace, createReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:placeId', getReviewsByPlace);
router.post('/', protect, createReview);

module.exports = router;
