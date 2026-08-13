const District = require('../models/District');
const Place = require('../models/Place');

// @desc    Get all districts (optionally filter by state)
// @route   GET /api/v1/districts
// @access  Public
const getDistricts = async (req, res) => {
  try {
    const { stateId } = req.query;
    const filter = stateId ? { stateId: stateId.toLowerCase() } : {};
    const districts = await District.find(filter).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: districts.length,
      districts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching districts', error: error.message });
  }
};

// @desc    Get district details with tourist places
// @route   GET /api/v1/districts/:id
// @access  Public
const getDistrictById = async (req, res) => {
  try {
    const { id } = req.params;
    const district = await District.findOne({ districtId: id.toLowerCase() });

    if (!district) {
      return res.status(404).json({ success: false, message: 'District not found' });
    }

    const touristPlaces = await Place.find({ districtId: district.districtId }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      district,
      touristPlaces,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching district details', error: error.message });
  }
};

// @desc    Create district (Admin)
// @route   POST /api/v1/districts
// @access  Private/Admin
const createDistrict = async (req, res) => {
  try {
    const { districtId, stateId, name, image, description } = req.body;
    const exists = await District.findOne({ districtId: districtId.toLowerCase() });

    if (exists) {
      return res.status(400).json({ success: false, message: 'District ID already exists' });
    }

    const district = await District.create({
      districtId: districtId.toLowerCase(),
      stateId: stateId.toLowerCase(),
      name,
      image,
      description,
    });

    res.status(201).json({ success: true, message: 'District created successfully', district });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating district', error: error.message });
  }
};

module.exports = { getDistricts, getDistrictById, createDistrict };
