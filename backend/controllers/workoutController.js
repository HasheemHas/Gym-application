const Workout = require('../models/Workout');

// @desc    Get all workouts
// @route   GET /api/workouts
// @access  Public
const getWorkouts = async (req, res) => {
    try {
        const workouts = await Workout.find({});
        res.json(workouts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get workout by ID
// @route   GET /api/workouts/:id
// @access  Public
const getWorkoutById = async (req, res) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (workout) {
            res.json(workout);
        } else {
            res.status(404).json({ message: 'Workout not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a workout
// @route   POST /api/workouts
// @access  Private/Admin/Trainer
const createWorkout = async (req, res) => {
    try {
        const workout = await Workout.create(req.body);
        res.status(201).json(workout);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a workout
// @route   PUT /api/workouts/:id
// @access  Private/Admin/Trainer
const updateWorkout = async (req, res) => {
    try {
        const workout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (workout) {
            res.json(workout);
        } else {
            res.status(404).json({ message: 'Workout not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a workout
// @route   DELETE /api/workouts/:id
// @access  Private/Admin
const deleteWorkout = async (req, res) => {
    try {
        const workout = await Workout.findById(req.params.id);
        if (workout) {
            await workout.deleteOne();
            res.json({ message: 'Workout deleted' });
        } else {
            res.status(404).json({ message: 'Workout not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getWorkouts, getWorkoutById, createWorkout, updateWorkout, deleteWorkout };
