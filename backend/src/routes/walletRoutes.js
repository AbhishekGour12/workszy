const express = require('express');
const walletController = require('../controllers/walletController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validate');
const { createOrderSchema, verifyPaymentSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/packages', walletController.getPackages);
router.post('/webhook', walletController.instamojoWebhook);
router.post('/instamojo-webhook', walletController.instamojoWebhook);

router.get('/', authenticate, walletController.getWallet);
router.get('/transactions', authenticate, walletController.getTransactions);
router.get('/orders', authenticate, walletController.getPaymentOrders);
router.get('/receipt/:id', authenticate, walletController.getReceipt);
router.get('/order-status/:orderId', authenticate, walletController.getOrderStatus);
router.post('/create-order', authenticate, validate(createOrderSchema), walletController.createOrder);
router.post('/verify-payment', authenticate, validate(verifyPaymentSchema), walletController.verifyPayment);

module.exports = router;
