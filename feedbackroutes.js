const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackcontroller');

router.post('/', feedbackController.submitFeedback);
router.get('/', feedbackController.getFeedbacks);

module.exports = router;