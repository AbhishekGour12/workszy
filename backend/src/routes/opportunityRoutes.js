const express = require('express');
const opportunityController = require('../controllers/opportunityController');
const { authenticate, optionalAuth } = require('../middlewares/auth');

const router = express.Router();

// Authenticated user collections (must come before /:id)
router.get('/unlocked', authenticate, opportunityController.getUnlockedOpportunities);
router.get('/saved', authenticate, opportunityController.getSavedOpportunities);

// Public browsing (private fields stripped unless unlocked)
router.get('/', optionalAuth, opportunityController.listOpportunities);
router.get('/:id', optionalAuth, opportunityController.getOpportunityById);

// Protected actions
router.post('/:id/unlock', authenticate, opportunityController.unlockOpportunity);
router.post('/:id/save', authenticate, opportunityController.toggleSaveOpportunity);

module.exports = router;
