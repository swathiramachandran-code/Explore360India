const express = require('express');
const router = express.Router();
const { getStates, getStateById, createState, updateState, deleteState } = require('../controllers/stateController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getStates);
router.get('/:id', getStateById);

router.post('/', protect, adminOnly, createState);
router.put('/:id', protect, adminOnly, updateState);
router.delete('/:id', protect, adminOnly, deleteState);

module.exports = router;
