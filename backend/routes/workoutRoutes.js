const express = require('express');
const router = express.Router();
const { getWorkouts, getWorkoutById, createWorkout, updateWorkout, deleteWorkout } = require('../controllers/workoutController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getWorkouts).post(protect, createWorkout); // Ideally check for role inside controller or add separate middleware
router.route('/:id').get(getWorkoutById).put(protect, updateWorkout).delete(protect, admin, deleteWorkout);

module.exports = router;
