const express = require('express');
const router = express.Router();
const { submitComplaint, getComplaints } = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', submitComplaint);
router.get('/', protect, adminOnly, getComplaints);

module.exports = router;
