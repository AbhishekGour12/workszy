const express = require('express');
const adminController = require('../controllers/adminController');
const { authenticate, authorizeRoles } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const {
  opportunitySchema,
  creditPackageSchema,
  creditAdjustmentSchema,
} = require('../validators/schemas');

const router = express.Router();

router.use(authenticate, authorizeRoles('ADMIN', 'SUPER_ADMIN'));

router.get('/dashboard', adminController.getDashboardStats);

router.get('/users', adminController.listUsers);
router.post('/users/bulk-action', adminController.bulkUserAction);
router.get('/users/:id', adminController.getUserDetail);
router.patch('/users/:id/toggle-status', adminController.toggleUserStatus);
router.post('/credit-adjustments', validate(creditAdjustmentSchema), adminController.adjustUserCredits);

router.get('/opportunities', adminController.listAdminOpportunities);
router.post('/opportunities/bulk-delete', adminController.bulkDeleteOpportunities);
router.post('/opportunities/bulk-update', adminController.bulkUpdateOpportunities);
router.post('/opportunities', validate(opportunitySchema), adminController.createOpportunity);
router.put('/opportunities/:id', validate(opportunitySchema.partial()), adminController.updateOpportunity);
router.delete('/opportunities/:id', adminController.deleteOpportunity);

router.get('/packages', adminController.listAdminPackages);
router.post('/packages', validate(creditPackageSchema), adminController.createPackage);
router.put('/packages/:id', validate(creditPackageSchema.partial()), adminController.updatePackage);
router.delete('/packages/:id', adminController.deletePackage);

router.get('/categories', adminController.listCategories);
router.post('/categories', adminController.createCategory);
router.delete('/categories/:id', adminController.deleteCategory);
router.post('/skills', adminController.createSkill);

router.get('/transactions', adminController.listAllTransactions);
router.get('/payments', adminController.listAllPayments);

router.get('/support', adminController.listSupportTickets);
router.post('/support/bulk-delete', adminController.bulkDeleteSupportTickets);
router.patch('/support/:id', adminController.updateSupportTicket);
router.delete('/support/:id', adminController.deleteSupportTicket);

router.put('/settings/:key', adminController.updateWebsiteSetting);
router.get('/activity-logs', adminController.listActivityLogs);

module.exports = router;
