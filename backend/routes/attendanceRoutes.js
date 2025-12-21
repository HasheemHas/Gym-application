const express = require('express');
const router = express.Router();
const { checkIn, checkOut, getAttendance } = require('../controllers/attendanceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getAttendance);
router.post('/checkin', protect, checkIn);
router.post('/checkout', protect, checkOut);

module.exports = router;
