const Contact = require('../models/Contact');

// @desc    Submit user complaint / feedback
// @route   POST /api/v1/contact
// @access  Public / Private
const submitComplaint = async (req, res) => {
  try {
    const { placeId, category, message, name } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message description is required' });
    }

    const complaint = await Contact.create({
      placeId: placeId ? placeId.toLowerCase() : null,
      category: category || 'other',
      message: message.trim(),
      name: name || (req.user ? req.user.fullName : 'Anonymous Traveler'),
      userId: req.user ? req.user._id : null,
    });

    res.status(201).json({
      success: true,
      message: 'Complaint/feedback submitted successfully',
      complaint,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error submitting complaint', error: error.message });
  }
};

// @desc    Get all complaints / feedback (Admin)
// @route   GET /api/v1/contact
// @access  Private/Admin
const getComplaints = async (req, res) => {
  try {
    const complaints = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching complaints', error: error.message });
  }
};

module.exports = { submitComplaint, getComplaints };
