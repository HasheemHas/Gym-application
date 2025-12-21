const express = require('express');
const router = express.Router();
const { getDiets, getDietById, createDiet, deleteDiet } = require('../controllers/dietController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getDiets).post(protect, createDiet);
router.route('/:id').get(getDietById).delete(protect, admin, deleteDiet);

module.exports = router;
