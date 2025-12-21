const mongoose = require('mongoose');

const attendanceSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    date: {
        type: Date,
        default: Date.now
    },
    checkIn: {
        type: String, // HH:mm
        required: true
    },
    checkOut: {
        type: String // HH:mm
    },
    status: {
        type: String,
        enum: ['present', 'absent'],
        default: 'present'
    }
}, { timestamps: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
