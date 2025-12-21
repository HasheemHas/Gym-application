const mongoose = require('mongoose');

const dietPlanSchema = mongoose.Schema({
    name: { type: String, required: true },
    calories: Number,
    protein: Number,
    fat: Number,
    carbs: Number,
    goal: { type: String, enum: ['weight_loss', 'weight_gain', 'maintenance'] },
    type: { type: String, enum: ['Veg', 'Non-Veg', 'Vegan'] },
    meals: { type: Array, default: [] }, // Array of meal objects
}, { timestamps: true });

module.exports = mongoose.model('DietPlan', dietPlanSchema);
