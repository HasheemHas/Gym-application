const express = require('express');
const router = express.Router();
const { getTrainers, createTrainer } = require('../controllers/trainerController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getTrainers).post(protect, admin, createTrainer);

module.exports = router;
