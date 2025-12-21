const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['member', 'trainer', 'admin'], default: 'member' },
    phone: String,
    age: { type: Number, required: true, min: 16 }, // Age must be greater than 15
    aadharCard: String, // Path to uploaded file
    additionalDocs: [String], // Array of paths or names for other docs
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    membership: {
        planName: { type: String, default: 'Basic' },
        price: { type: Number, default: 0 },
        expiryDate: Date
    },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
