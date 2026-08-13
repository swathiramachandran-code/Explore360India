const State = require('../models/State');
const District = require('../models/District');

// @desc    Get all Indian states
// @route   GET /api/v1/states
// @access  Public
const getStates = async (req, res) => {
  try {
    const states = await State.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      count: states.length,
      states,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching states', error: error.message });
  }
};

// @desc    Get single state with its districts
// @route   GET /api/v1/states/:id
// @access  Public
const getStateById = async (req, res) => {
  try {
    const { id } = req.params;
    const state = await State.findOne({ stateId: id.toLowerCase() });

    if (!state) {
      return res.status(404).json({ success: false, message: 'State not found' });
    }

    const districts = await District.find({ stateId: state.stateId }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      state,
      districts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error fetching state details', error: error.message });
  }
};

// @desc    Create a state (Admin)
// @route   POST /api/v1/states
// @access  Private/Admin
const createState = async (req, res) => {
  try {
    const { stateId, name, image, description } = req.body;
    const stateExists = await State.findOne({ stateId: stateId.toLowerCase() });

    if (stateExists) {
      return res.status(400).json({ success: false, message: 'State ID already exists' });
    }

    const state = await State.create({
      stateId: stateId.toLowerCase(),
      name,
      image,
      description,
    });

    res.status(201).json({ success: true, message: 'State created successfully', state });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating state', error: error.message });
  }
};

// @desc    Update a state (Admin)
// @route   PUT /api/v1/states/:id
// @access  Private/Admin
const updateState = async (req, res) => {
  try {
    const { id } = req.params;
    let state = await State.findOne({ stateId: id.toLowerCase() });

    if (!state) {
      return res.status(404).json({ success: false, message: 'State not found' });
    }

    state = await State.findOneAndUpdate({ stateId: id.toLowerCase() }, req.body, { new: true });
    res.status(200).json({ success: true, message: 'State updated successfully', state });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating state', error: error.message });
  }
};

// @desc    Delete a state (Admin)
// @route   DELETE /api/v1/states/:id
// @access  Private/Admin
const deleteState = async (req, res) => {
  try {
    const { id } = req.params;
    const state = await State.findOneAndDelete({ stateId: id.toLowerCase() });

    if (!state) {
      return res.status(404).json({ success: false, message: 'State not found' });
    }

    res.status(200).json({ success: true, message: 'State deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error deleting state', error: error.message });
  }
};

module.exports = { getStates, getStateById, createState, updateState, deleteState };
