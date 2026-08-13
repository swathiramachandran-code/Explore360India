const express = require('express');
const router = express.Router();
const { getDistricts, getDistrictById, createDistrict } = require('../controllers/districtController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getDistricts);
router.get('/:id', getDistrictById);
router.post('/', protect, adminOnly, createDistrict);

module.exports = router;
