const mongoose = require('mongoose');

const trainerSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional link
    name: { type: String, required: true },
    speciality: String,
    bio: String,
    img: String,
}, { timestamps: true });

module.exports = mongoose.model('Trainer', trainerSchema);
