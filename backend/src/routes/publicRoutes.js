const express = require('express');
const publicController = require('../controllers/publicController');

const router = express.Router();

router.get('/homepage', publicController.getHomepageData);
router.get('/taxonomy', publicController.getCategoriesAndSkills);
router.get('/settings', publicController.getPublicSettings);

module.exports = router;
