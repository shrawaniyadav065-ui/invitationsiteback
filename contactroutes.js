const express = require('express');
const router = express.Router();
const contactController = require('./contactcontroller')

router.post('/', contactController.submitContact);
router.get('/', contactController.getContacts);

module.exports = router;
