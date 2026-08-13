const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  uploadAvatar,
  getFavorites,
  toggleFavorite,
  removeFavorite,
  getRecentlyViewed,
  addRecentlyViewed,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/avatar', protect, upload.single('avatar'), uploadAvatar);

router.get('/favorites', protect, getFavorites);
router.post('/favorites/:placeId', protect, toggleFavorite);
router.delete('/favorites/:placeId', protect, removeFavorite);

router.get('/recently-viewed', protect, getRecentlyViewed);
router.post('/recently-viewed', protect, addRecentlyViewed);

module.exports = router;
