const Razorpay = require('razorpay');
const crypto = require('crypto');
const env = require('../config/env');
const {
  sequelize,
  Wallet,
  WalletTransaction,
  CreditPackage,
  PaymentOrder,
  Notification,
} = require('../models');

const getRazorpayClient = () => {
  const { keyId, keySecret } = env.razorpay;
  const isConfigured =
    keyId &&
    keySecret &&
    keyId.startsWith('rzp_') &&
    !keyId.includes('placeholder') &&
    !keyId.includes('your_key_id') &&
    !keySecret.includes('placeholder') &&
    !keySecret.includes('your_razorpay');

  if (isConfigured) {
    return new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }
  return null;
};

const getWallet = async (req, res, next) => {
  try {
    const wallet = await Wallet.findOne({ where: { userId: req.user.id } });
    res.json({ success: true, data: wallet });
  } catch (error) {
    next(error);
  }
};

const getTransactions = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;

    const { rows, count } = await WalletTransaction.findAndCountAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    res.json({
      success: true,
      data: {
        items: rows,
        pagination: { total: count, page, limit, totalPages: Math.ceil(count / limit) },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getPackages = async (_req, res, next) => {
  try {
    const packages = await CreditPackage.findAll({
      where: { isActive: true },
      order: [['sortOrder', 'ASC'], ['priceInr', 'ASC']],
    });
    res.json({ success: true, data: packages });
  } catch (error) {
    next(error);
  }
};

const getPaymentOrders = async (req, res, next) => {
  try {
    const orders = await PaymentOrder.findAll({
      where: { userId: req.user.id },
      include: [{ model: CreditPackage, as: 'package', attributes: ['id', 'name', 'credits', 'priceInr'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

const createOrder = async (req, res, next) => {
  try {
    const { packageId, idempotencyKey } = req.body;

    // Never trust amount or credits from frontend — always look up package on server
    const pkg = await CreditPackage.findOne({ where: { id: packageId, isActive: true } });
    if (!pkg) {
      return res.status(404).json({ success: false, message: 'Credit package not found or inactive' });
    }

    if (idempotencyKey) {
      const existingOrder = await PaymentOrder.findOne({
        where: { idempotencyKey, userId: req.user.id },
      });
      if (existingOrder) {
        return res.json({
          success: true,
          data: {
            orderId: existingOrder.razorpayOrderId,
            amount: existingOrder.amountInr * 100,
            currency: existingOrder.currency,
            keyId: env.razorpay.keyId,
            package: pkg,
            paymentOrder: existingOrder,
          },
        });
      }
    }

    const rzp = getRazorpayClient();
    const receiptNumber = `RCPT-${Date.now()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    let razorpayOrderId;
    let isDemoMode = false;

    if (rzp) {
      const rzpOrder = await rzp.orders.create({
        amount: pkg.priceInr * 100,
        currency: 'INR',
        receipt: receiptNumber,
        notes: {
          userId: req.user.id,
          packageId: pkg.id,
          credits: String(pkg.credits),
        },
      });
      razorpayOrderId = rzpOrder.id;
    } else {
      // Sandbox / Test fallback when Razorpay live keys are not yet configured
      isDemoMode = true;
      razorpayOrderId = `order_demo_${crypto.randomBytes(8).toString('hex')}`;
    }

    const paymentOrder = await PaymentOrder.create({
      userId: req.user.id,
      packageId: pkg.id,
      razorpayOrderId,
      amountInr: pkg.priceInr,
      creditsAmount: pkg.credits,
      currency: 'INR',
      status: 'CREATED',
      idempotencyKey: idempotencyKey || null,
      receiptNumber,
      metadata: { isDemoMode },
    });

    res.status(201).json({
      success: true,
      data: {
        orderId: razorpayOrderId,
        amount: pkg.priceInr * 100,
        currency: 'INR',
        keyId: env.razorpay.keyId,
        isDemoMode,
        package: pkg,
        paymentOrder,
      },
    });
  } catch (error) {
    next(error);
  }
};

const creditWalletForOrder = async (order, paymentId, signature, transaction) => {
  if (order.creditsCredited) {
    return null;
  }

  let wallet = await Wallet.findOne({
    where: { userId: order.userId },
    lock: transaction.LOCK.UPDATE,
    transaction,
  });

  if (!wallet) {
    wallet = await Wallet.create(
      { userId: order.userId, balance: 0, totalPurchased: 0, totalSpent: 0 },
      { transaction }
    );
  }

  const newBalance = wallet.balance + order.creditsAmount;
  await wallet.update(
    {
      balance: newBalance,
      totalPurchased: wallet.totalPurchased + order.creditsAmount,
    },
    { transaction }
  );

  await order.update(
    {
      status: 'PAID',
      razorpayPaymentId: paymentId,
      razorpaySignature: signature || null,
      creditsCredited: true,
    },
    { transaction }
  );

  await WalletTransaction.create(
    {
      walletId: wallet.id,
      userId: order.userId,
      type: 'CREDIT_PURCHASE',
      direction: 'CREDIT',
      amount: order.creditsAmount,
      balanceAfter: newBalance,
      description: `Purchased ${order.creditsAmount} credits (₹${order.amountInr})`,
      referenceId: order.razorpayOrderId,
    },
    { transaction }
  );

  await Notification.create(
    {
      userId: order.userId,
      title: 'Credits Added to Wallet',
      message: `${order.creditsAmount} credits have been added to your wallet. Receipt: ${order.receiptNumber}`,
      type: 'WALLET',
      linkUrl: '/dashboard/wallet',
    },
    { transaction }
  );

  return newBalance;
};

const verifyPayment = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    const order = await PaymentOrder.findOne({
      where: { razorpayOrderId, userId: req.user.id },
      lock: t.LOCK.UPDATE,
      transaction: t,
    });

    if (!order) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Payment order not found' });
    }

    if (order.creditsCredited) {
      await t.commit();
      const wallet = await Wallet.findOne({ where: { userId: req.user.id } });
      return res.json({
        success: true,
        message: 'Payment already verified',
        data: { walletBalance: wallet.balance, order },
      });
    }

    const isDemoOrder = order.metadata?.isDemoMode === true;
    if (!isDemoOrder) {
      const expectedSignature = crypto
        .createHmac('sha256', env.razorpay.keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (expectedSignature !== razorpaySignature) {
        await order.update({ status: 'FAILED' }, { transaction: t });
        await t.commit();
        return res.status(400).json({ success: false, message: 'Invalid payment signature' });
      }
    }

    const newBalance = await creditWalletForOrder(order, razorpayPaymentId, razorpaySignature, t);
    await t.commit();

    res.json({
      success: true,
      message: `${order.creditsAmount} credits added to your wallet!`,
      data: { walletBalance: newBalance, order },
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const razorpayWebhook = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const signature = req.headers['x-razorpay-signature'];
    const rawBody = JSON.stringify(req.body);

    if (env.razorpay.webhookSecret && !env.razorpay.webhookSecret.includes('placeholder')) {
      const expected = crypto
        .createHmac('sha256', env.razorpay.webhookSecret)
        .update(rawBody)
        .digest('hex');
      if (signature !== expected) {
        await t.rollback();
        return res.status(400).json({ success: false, message: 'Invalid webhook signature' });
      }
    }

    const event = req.body.event;
    if (event === 'payment.captured' || event === 'order.paid') {
      const payment = req.body.payload?.payment?.entity;
      const orderEntity = req.body.payload?.order?.entity;
      const targetOrderId = payment?.order_id || orderEntity?.id;
      if (targetOrderId) {
        const order = await PaymentOrder.findOne({
          where: { razorpayOrderId: targetOrderId },
          lock: t.LOCK.UPDATE,
          transaction: t,
        });
        if (order && !order.creditsCredited) {
          await creditWalletForOrder(order, payment?.id || `wh_${Date.now()}`, signature, t);
        }
      }
    }

    await t.commit();
    res.json({ status: 'ok' });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const getReceipt = async (req, res, next) => {
  try {
    const order = await PaymentOrder.findOne({
      where: { id: req.params.id, userId: req.user.id, status: 'PAID' },
      include: [{ model: CreditPackage, as: 'package', attributes: ['name', 'credits', 'priceInr'] }],
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Receipt not found' });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

const getOrderStatus = async (req, res, next) => {
  try {
    const order = await PaymentOrder.findOne({
      where: { razorpayOrderId: req.params.orderId, userId: req.user.id },
      include: [{ model: CreditPackage, as: 'package', attributes: ['name', 'credits'] }],
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    const wallet = await Wallet.findOne({ where: { userId: req.user.id } });
    res.json({
      success: true,
      data: {
        order,
        walletBalance: wallet?.balance ?? 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWallet,
  getTransactions,
  getPackages,
  getPaymentOrders,
  createOrder,
  verifyPayment,
  razorpayWebhook,
  getReceipt,
  getOrderStatus,
};
