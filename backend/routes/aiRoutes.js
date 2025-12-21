const express = require('express');
const router = express.Router();
const { generateDiet, generateWorkout, generateAnalyze, generateAIChat } = require('../controllers/aiController');

router.post('/diet', generateDiet);
router.post('/workout', generateWorkout);
router.post('/analyze', generateAnalyze);
router.post('/chat', generateAIChat);

module.exports = router;
