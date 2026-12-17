const crypto = require('crypto');
const env = require('../config/env');
const {
  sequelize,
  User,
  UserProfile,
  Wallet,
  WalletTransaction,
  CreditPackage,
  PaymentOrder,
  Notification,
} = require('../models');

const getInstamojoConfig = () => {
  const { apiKey, authToken, salt, env: mojoEnv } = env.instamojo;
  const isConfigured = Boolean(apiKey && authToken && !apiKey.includes('your_'));
  const baseUrl =
    mojoEnv === 'test' ? 'https://test.instamojo.com/api/1.1' : 'https://www.instamojo.com/api/1.1';
  return { isConfigured, apiKey, authToken, salt, baseUrl };
};

const verifyInstamojoMac = (payload, salt) => {
  if (!salt || !payload || !payload.mac) return false;
  const keys = Object.keys(payload)
    .filter((k) => k !== 'mac')
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  const message = keys.map((k) => String(payload[k] ?? '')).join('|');
  const expected = crypto.createHmac('sha1', salt).update(message).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(String(payload.mac), 'utf8'));
  } catch {
    return false;
  }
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
            paymentUrl: existingOrder.metadata?.paymentUrl || null,
            gateway: 'instamojo',
            amount: existingOrder.amountInr * 100,
            currency: existingOrder.currency,
            isDemoMode: Boolean(existingOrder.metadata?.isDemoMode),
            package: pkg,
            paymentOrder: existingOrder,
          },
        });
      }
    }

    const mojo = getInstamojoConfig();
    const receiptNumber = `RCPT-${Date.now()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    let orderId;
    let paymentUrl = null;
    let isDemoMode = false;

    if (mojo.isConfigured) {
      const userRecord = await User.findByPk(req.user.id, {
        include: [{ model: UserProfile, as: 'profile' }],
      });
      const buyerName =
        userRecord?.profile?.fullName || (req.user.email ? req.user.email.split('@')[0] : 'Workszy User');
      const buyerEmail = userRecord?.email || req.user.email;
      const buyerPhone = userRecord?.profile?.phone || undefined;

      const frontendBase = (env.frontendUrl || 'https://workszy.in').split(',')[0].trim().replace(/\/+$/, '');
      const redirectUrl = `${frontendBase}/dashboard/wallet?instamojo_redirect=1`;

      const formBody = new URLSearchParams({
        purpose: `Workszy ${pkg.name} (${pkg.credits} Credits)`,
        amount: String(pkg.priceInr),
        buyer_name: buyerName,
        email: buyerEmail,
        redirect_url: redirectUrl,
        allow_repeated_payments: 'False',
        send_email: 'False',
        send_sms: 'False',
      });
      if (buyerPhone) formBody.set('phone', buyerPhone);
      if (env.backendUrl && env.backendUrl.startsWith('https://')) {
        formBody.set('webhook', `${env.backendUrl.replace(/\/+$/, '')}/api/wallet/instamojo-webhook`);
      }

      const mojoRes = await fetch(`${mojo.baseUrl}/payment-requests/`, {
        method: 'POST',
        headers: {
          'X-Api-Key': mojo.apiKey,
          'X-Auth-Token': mojo.authToken,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      const mojoJson = await mojoRes.json();
      if (!mojoRes.ok || !mojoJson.success || !mojoJson.payment_request?.id) {
        const errMsg =
          typeof mojoJson.message === 'string'
            ? mojoJson.message
            : JSON.stringify(mojoJson.message || 'Instamojo payment request failed');
        return res.status(502).json({ success: false, message: `Instamojo error: ${errMsg}` });
      }

      orderId = mojoJson.payment_request.id;
      paymentUrl = mojoJson.payment_request.longurl;
    } else {
      isDemoMode = true;
      orderId = `order_demo_${crypto.randomBytes(8).toString('hex')}`;
    }

    const paymentOrder = await PaymentOrder.create({
      userId: req.user.id,
      packageId: pkg.id,
      razorpayOrderId: orderId,
      amountInr: pkg.priceInr,
      creditsAmount: pkg.credits,
      currency: 'INR',
      status: 'CREATED',
      idempotencyKey: idempotencyKey || null,
      receiptNumber,
      metadata: { isDemoMode, gateway: 'instamojo', paymentUrl },
    });

    res.status(201).json({
      success: true,
      data: {
        orderId,
        paymentUrl,
        gateway: 'instamojo',
        amount: pkg.priceInr * 100,
        currency: 'INR',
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
      title: 'Access Credits Added',
      message: `${order.creditsAmount} credits have been added to your account. Receipt: ${order.receiptNumber}`,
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
    const paymentRequestId = req.body.paymentRequestId || req.body.razorpayOrderId;
    const paymentId = req.body.paymentId || req.body.razorpayPaymentId;

    if (!paymentRequestId || !paymentId) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Missing paymentRequestId or paymentId' });
    }

    const order = await PaymentOrder.findOne({
      where: { razorpayOrderId: paymentRequestId, userId: req.user.id },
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
      const mojo = getInstamojoConfig();
      const verifyRes = await fetch(
        `${mojo.baseUrl}/payment-requests/${encodeURIComponent(paymentRequestId)}/${encodeURIComponent(paymentId)}/`,
        {
          headers: {
            'X-Api-Key': mojo.apiKey,
            'X-Auth-Token': mojo.authToken,
          },
        }
      );
      const verifyJson = await verifyRes.json();
      const payment = verifyJson?.payment_request?.payment;

      if (
        !verifyRes.ok ||
        !verifyJson.success ||
        !payment ||
        payment.status !== 'Credit' ||
        Number(payment.amount) < Number(order.amountInr)
      ) {
        await order.update({ status: 'FAILED' }, { transaction: t });
        await t.commit();
        return res.status(400).json({
          success: false,
          message: 'Payment was not completed or failed verification with Instamojo',
        });
      }
    }

    const newBalance = await creditWalletForOrder(order, paymentId, paymentRequestId, t);
    await t.commit();

    res.json({
      success: true,
      message: `${order.creditsAmount} credits added to your account!`,
      data: { walletBalance: newBalance, order },
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const instamojoWebhook = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const payload = req.body || {};
    const mojo = getInstamojoConfig();

    if (mojo.salt && !verifyInstamojoMac(payload, mojo.salt)) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid Instamojo webhook MAC' });
    }

    if (payload.status === 'Credit' && payload.payment_request_id && payload.payment_id) {
      const order = await PaymentOrder.findOne({
        where: { razorpayOrderId: payload.payment_request_id },
        lock: t.LOCK.UPDATE,
        transaction: t,
      });
      if (order && !order.creditsCredited && Number(payload.amount) >= Number(order.amountInr)) {
        await creditWalletForOrder(order, payload.payment_id, payload.mac || null, t);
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
  instamojoWebhook,
  getReceipt,
  getOrderStatus,
};
