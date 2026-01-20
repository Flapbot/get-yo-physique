const express = require('express');
const router = express.Router();
const plansController = require('../controllers/plansController');
const authMiddleware = require('../middleware/auth');

router.get('/workout', authMiddleware, plansController.getWorkoutPlan);
router.get('/diet', authMiddleware, plansController.getDietPlan);

module.exports = router;

