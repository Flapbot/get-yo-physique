const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, progressController.getProgress);
router.post('/', authMiddleware, progressController.createProgress);

module.exports = router;

