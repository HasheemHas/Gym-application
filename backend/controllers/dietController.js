const DietPlan = require('../models/DietPlan');

// @desc    Get all diet plans
// @route   GET /api/diets
// @access  Public
const getDiets = async (req, res) => {
    try {
        const diets = await DietPlan.find({});
        res.json(diets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get diet plan by ID
// @route   GET /api/diets/:id
// @access  Public
const getDietById = async (req, res) => {
    try {
        const diet = await DietPlan.findById(req.params.id);
        if (diet) {
            res.json(diet);
        } else {
            res.status(404).json({ message: 'Diet plan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a diet plan
// @route   POST /api/diets
// @access  Private/Admin/Trainer
const createDiet = async (req, res) => {
    try {
        const diet = await DietPlan.create(req.body);
        res.status(201).json(diet);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a diet plan
// @route   DELETE /api/diets/:id
// @access  Private/Admin
const deleteDiet = async (req, res) => {
    try {
        const diet = await DietPlan.findById(req.params.id);
        if (diet) {
            await diet.deleteOne();
            res.json({ message: 'Diet plan deleted' });
        } else {
            res.status(404).json({ message: 'Diet plan not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDiets, getDietById, createDiet, deleteDiet };
