const Attendance = require('../models/Attendance');

// @desc    Check-in user
// @route   POST /api/attendance/checkin
// @access  Private
const checkIn = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if already checked in today
        const existingRecord = await Attendance.findOne({
            user: req.user.id,
            date: { $gte: today }
        });

        if (existingRecord) {
            return res.status(400).json({ message: 'Already checked in for today' });
        }

        const now = new Date();
        const checkInTime = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');

        const record = await Attendance.create({
            user: req.user.id,
            checkIn: checkInTime,
            date: now
        });

        res.status(201).json(record);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Check-out user
// @route   POST /api/attendance/checkout
// @access  Private
const checkOut = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const record = await Attendance.findOne({
            user: req.user.id,
            date: { $gte: today },
            checkOut: { $exists: false }
        });

        if (!record) {
            return res.status(404).json({ message: 'Active check-in record not found for today' });
        }

        const now = new Date();
        record.checkOut = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
        await record.save();

        res.json(record);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get attendance history (Admin/User)
// @route   GET /api/attendance
// @access  Private
const getAttendance = async (req, res) => {
    try {
        let query = {};
        if (req.user.role !== 'admin') {
            query.user = req.user.id;
        }

        const history = await Attendance.find(query)
            .populate('user', 'name email role')
            .sort({ date: -1 });

        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { checkIn, checkOut, getAttendance };
