const Place = require('../models/Place');
const State = require('../models/State');
const District = require('../models/District');

// @desc    Get tourist places with search, category, state, district filters
// @route   GET /api/v1/places
// @access  Public
const getPlaces = async (req, res) => {
  try {
    const { category, stateId, districtId, search } = req.query;
    let filter = {};

    if (category) filter.category = category.toLowerCase();
    if (stateId) filter.stateId = stateId.toLowerCase();
    if (districtId) filter.districtId = districtId.toLowerCase();

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: searchRegex }, { description: searchRegex }, { location: searchRegex }];
    }

    const places = await Place.find(filter).sort({ rating: -1, name: 1 });

    res.status(200).json({
      success: true,
      count: places.length,
      places,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching places', error: error.message });
  }
};

// @desc    Get single place by placeId
// @route   GET /api/v1/places/:id
// @access  Public
const getPlaceById = async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findOne({ placeId: id.toLowerCase() });

    if (!place) {
      return res.status(404).json({ success: false, message: 'Tourist place not found' });
    }

    res.status(200).json({
      success: true,
      place,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching place details', error: error.message });
  }
};

// @desc    Create place (Admin)
// @route   POST /api/v1/places
// @access  Private/Admin
const createPlace = async (req, res) => {
  try {
    const { placeId, districtId, stateId, name } = req.body;
    const exists = await Place.findOne({ placeId: placeId.toLowerCase() });

    if (exists) {
      return res.status(400).json({ success: false, message: 'Place ID already exists' });
    }

    const place = await Place.create({
      ...req.body,
      placeId: placeId.toLowerCase(),
      districtId: districtId.toLowerCase(),
      stateId: stateId.toLowerCase(),
    });

    res.status(201).json({ success: true, message: 'Tourist place created successfully', place });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating place', error: error.message });
  }
};

// @desc    Update place (Admin)
// @route   PUT /api/v1/places/:id
// @access  Private/Admin
const updatePlace = async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findOneAndUpdate({ placeId: id.toLowerCase() }, req.body, { new: true });

    if (!place) {
      return res.status(404).json({ success: false, message: 'Tourist place not found' });
    }

    res.status(200).json({ success: true, message: 'Tourist place updated', place });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating place', error: error.message });
  }
};

// @desc    Delete place (Admin)
// @route   DELETE /api/v1/places/:id
// @access  Private/Admin
const deletePlace = async (req, res) => {
  try {
    const { id } = req.params;
    const place = await Place.findOneAndDelete({ placeId: id.toLowerCase() });

    if (!place) {
      return res.status(404).json({ success: false, message: 'Tourist place not found' });
    }

    res.status(200).json({ success: true, message: 'Tourist place deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error deleting place', error: error.message });
  }
};

// @desc    Live global search (States, Districts, Places)
// @route   GET /api/v1/search
// @access  Public
const globalSearch = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.status(200).json({ success: true, results: [] });
    }

    const regex = new RegExp(q.trim(), 'i');

    const [states, districts, places] = await Promise.all([
      State.find({ $or: [{ name: regex }, { description: regex }] }).limit(5),
      District.find({ $or: [{ name: regex }, { description: regex }] }).limit(5),
      Place.find({ $or: [{ name: regex }, { description: regex }, { location: regex }] }).limit(10),
    ]);

    const results = [
      ...states.map((s) => ({ type: 'state', id: s.stateId, name: s.name, image: s.image, subtitle: s.description })),
      ...districts.map((d) => ({ type: 'district', id: d.districtId, name: d.name, image: d.image, subtitle: d.description })),
      ...places.map((p) => ({ type: 'place', id: p.placeId, name: p.name, image: p.image, subtitle: p.location, rating: p.rating })),
    ];

    res.status(200).json({ success: true, count: results.length, results });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error conducting search', error: error.message });
  }
};

module.exports = { getPlaces, getPlaceById, createPlace, updatePlace, deletePlace, globalSearch };
