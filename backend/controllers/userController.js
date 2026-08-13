const User = require('../models/User');
const Place = require('../models/Place');

// @desc    Get user profile details
// @route   GET /api/v1/users/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-otp');
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching profile', error: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/v1/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { fullName, email, phone, avatar } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (fullName) user.fullName = fullName.trim();
    if (email) user.email = email.trim().toLowerCase();
    if (phone) user.phone = phone.trim();
    if (avatar) user.avatar = avatar;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating profile', error: error.message });
  }
};

// @desc    Upload profile picture
// @route   POST /api/v1/users/avatar
// @access  Private
const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image file' });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;
    const user = await User.findById(req.user._id);
    user.avatar = avatarUrl;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Avatar uploaded successfully',
      avatar: avatarUrl,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error uploading avatar', error: error.message });
  }
};

// @desc    Get user favorite tourist places
// @route   GET /api/v1/users/favorites
// @access  Private
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const favoritePlaces = await Place.find({ placeId: { $in: user.favorites } });

    res.status(200).json({
      success: true,
      count: favoritePlaces.length,
      favorites: favoritePlaces,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching favorites', error: error.message });
  }
};

// @desc    Add or toggle favorite place
// @route   POST /api/v1/users/favorites/:placeId
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const { placeId } = req.params;
    const user = await User.findById(req.user._id);

    const existsIndex = user.favorites.indexOf(placeId);
    let isLiked = false;

    if (existsIndex > -1) {
      user.favorites.splice(existsIndex, 1);
      isLiked = false;
    } else {
      user.favorites.push(placeId);
      isLiked = true;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: isLiked ? 'Place added to favorites' : 'Place removed from favorites',
      isLiked,
      favorites: user.favorites,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating favorites', error: error.message });
  }
};

// @desc    Remove place from favorites
// @route   DELETE /api/v1/users/favorites/:placeId
// @access  Private
const removeFavorite = async (req, res) => {
  try {
    const { placeId } = req.params;
    const user = await User.findById(req.user._id);

    user.favorites = user.favorites.filter((id) => id !== placeId);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Place removed from favorites',
      favorites: user.favorites,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error removing favorite', error: error.message });
  }
};

// @desc    Get recently viewed places
// @route   GET /api/v1/users/recently-viewed
// @access  Private
const getRecentlyViewed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const placeIds = user.recentlyViewed.map((item) => item.placeId);
    const places = await Place.find({ placeId: { $in: placeIds } });

    res.status(200).json({
      success: true,
      recentlyViewed: places,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching recently viewed', error: error.message });
  }
};

// @desc    Record recently viewed place
// @route   POST /api/v1/users/recently-viewed
// @access  Private
const addRecentlyViewed = async (req, res) => {
  try {
    const { placeId } = req.body;
    if (!placeId) {
      return res.status(400).json({ success: false, message: 'Place ID is required' });
    }

    const user = await User.findById(req.user._id);

    // Remove duplicates
    user.recentlyViewed = user.recentlyViewed.filter((item) => item.placeId !== placeId);
    user.recentlyViewed.unshift({ placeId, viewedAt: new Date() });

    // Keep last 10
    if (user.recentlyViewed.length > 10) {
      user.recentlyViewed = user.recentlyViewed.slice(0, 10);
    }

    await user.save();

    res.status(200).json({ success: true, message: 'Recorded recently viewed place' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error adding recently viewed', error: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadAvatar,
  getFavorites,
  toggleFavorite,
  removeFavorite,
  getRecentlyViewed,
  addRecentlyViewed,
};
