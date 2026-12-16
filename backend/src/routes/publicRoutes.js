const express = require('express');
const publicController = require('../controllers/publicController');
const { optionalAuth } = require('../middlewares/auth');

const router = express.Router();

router.get('/homepage', publicController.getHomepageData);
router.get('/taxonomy', publicController.getCategoriesAndSkills);
router.get('/settings', publicController.getPublicSettings);
router.get('/push/vapid-key', publicController.getPushVapidKey);
router.post('/push/subscribe', optionalAuth, publicController.subscribePush);
router.post('/push/unsubscribe', publicController.unsubscribePush);

module.exports = router;
