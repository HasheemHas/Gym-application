const mongoose = require('mongoose');

const workoutSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    category: String,
    video_url: String,
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer' },
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
