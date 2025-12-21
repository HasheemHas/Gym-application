const mongoose = require('mongoose');

const chatMessageSchema = mongoose.Schema({
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional for public rooms
    room: { type: String, default: 'general' },
    message: String,
}, { timestamps: true });

module.exports = mongoose.model('ChatMessage', chatMessageSchema);
