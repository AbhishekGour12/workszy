const express = require('express');
const userController = require('../controllers/userController');
const { authenticate, optionalAuth } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { uploadResume, uploadAvatar } = require('../middlewares/upload');
const { profileUpdateSchema, supportTicketSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/summary', authenticate, userController.getDashboardSummary);
router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, validate(profileUpdateSchema), userController.updateProfile);
router.post('/upload-resume', authenticate, uploadResume.single('resume'), userController.uploadResumeFile);
router.post('/upload-avatar', authenticate, uploadAvatar.single('avatar'), userController.uploadAvatarFile);

router.get('/notifications', authenticate, userController.getNotifications);
router.patch('/notifications/:id/read', authenticate, userController.markNotificationRead);

router.post('/support', optionalAuth, validate(supportTicketSchema), userController.createSupportTicket);
router.get('/support', authenticate, userController.getMyTickets);

module.exports = router;
