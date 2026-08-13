const User = require('../models/User');
const State = require('../models/State');
const District = require('../models/District');
const Place = require('../models/Place');
const Review = require('../models/Review');
const Contact = require('../models/Contact');

// @desc    Get admin dashboard stats
// @route   GET /api/v1/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const [totalUsers, totalStates, totalDistricts, totalPlaces, totalReviews, totalComplaints] = await Promise.all([
      User.countDocuments(),
      State.countDocuments(),
      District.countDocuments(),
      Place.countDocuments(),
      Review.countDocuments(),
      Contact.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalStates,
        totalDistricts,
        totalPlaces,
        totalReviews,
        totalComplaints,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching admin stats', error: error.message });
  }
};

// @desc    List all registered users (Admin)
// @route   GET /api/v1/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-otp').sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching users', error: error.message });
  }
};

module.exports = { getAdminStats, getUsers };
