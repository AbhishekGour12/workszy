const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const env = require('../config/env');
const { sequelize, User, Admin, Role, UserProfile, Wallet, Notification } = require('../models');
const { sendEmail } = require('../services/emailService');

const signToken = (user, roleName) => {
  return jwt.sign({ userId: user.id, role: roleName }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
};

const register = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { fullName, email, password, phone } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const existing = await User.findOne({ where: { email: normalizedEmail }, transaction: t });
    if (existing) {
      await t.rollback();
      return res.status(409).json({ success: false, message: 'Email is already registered' });
    }

    const userRole = await Role.findOne({ where: { name: 'USER' }, transaction: t });
    if (!userRole) {
      await t.rollback();
      return res.status(500).json({ success: false, message: 'Default USER role not configured' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(24).toString('hex');

    const user = await User.create(
      {
        roleId: userRole.id,
        email: normalizedEmail,
        passwordHash,
        verificationToken,
        isVerified: false,
        status: 'ACTIVE',
      },
      { transaction: t }
    );

    await UserProfile.create(
      {
        userId: user.id,
        fullName,
        phone: phone || null,
        skills: [],
      },
      { transaction: t }
    );

    await Wallet.create(
      {
        userId: user.id,
        balance: 0,
        totalPurchased: 0,
        totalSpent: 0,
      },
      { transaction: t }
    );

    await Notification.create(
      {
        userId: user.id,
        title: 'Welcome to Workszy!',
        message: 'Your account is ready. Browse jobs & freelance projects for free, and top up credits anytime to unlock direct contacts.',
        type: 'SUCCESS',
        linkUrl: '/opportunities',
      },
      { transaction: t }
    );

    await t.commit();

    // Send verification email asynchronously (non-blocking)
    sendEmail({
      to: normalizedEmail,
      subject: 'Verify your Workszy account',
      html: `<p>Hi ${fullName},</p><p>Verify your email by clicking: <a href="${env.frontendUrl}/verify-email?token=${verificationToken}">Verify Email</a></p>`,
    }).catch(() => {});

    const token = signToken(user, 'USER');
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: 'USER',
          isVerified: user.isVerified,
          fullName,
        },
      },
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      where: { email: normalizedEmail },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (user.status === 'SUSPENDED') {
      return res.status(403).json({ success: false, message: 'Account is suspended. Please contact support.' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    await user.update({ lastLoginAt: new Date() });

    const token = signToken(user, user.role.name);
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role.name,
          isVerified: user.isVerified,
          fullName: user.profile?.fullName || user.email,
          avatarUrl: user.profile?.avatarUrl || null,
          walletBalance: user.wallet?.balance ?? 0,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'email', 'isVerified', 'status', 'createdAt', 'lastLoginAt'],
      include: [
        { model: Role, as: 'role', attributes: ['id', 'name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
    });
    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        role: user.role.name,
        isVerified: user.isVerified,
        status: user.status,
        createdAt: user.createdAt,
        profile: user.profile,
        wallet: user.wallet,
      },
    });
  } catch (error) {
    next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(400).json({ success: false, message: 'Verification token is required' });
    }
    const user = await User.findOne({ where: { verificationToken: token } });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired verification token' });
    }
    await user.update({ isVerified: true, verificationToken: null });
    res.json({ success: true, message: 'Email verified successfully' });
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const normalizedEmail = req.body.email.toLowerCase().trim();
    const user = await User.findOne({ where: { email: normalizedEmail } });
    if (user) {
      const resetToken = crypto.randomBytes(24).toString('hex');
      const expires = new Date(Date.now() + 60 * 60 * 1000);
      await user.update({ resetPasswordToken: resetToken, resetPasswordExpires: expires });
      sendEmail({
        to: normalizedEmail,
        subject: 'Reset your Workszy password',
        html: `<p>Reset your password: <a href="${env.frontendUrl}/reset-password?token=${resetToken}">Reset Password</a></p>`,
      }).catch(() => {});
    }
    res.json({
      success: true,
      message: 'If an account exists for that email, a password reset link has been sent.',
    });
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const user = await User.findOne({ where: { resetPasswordToken: token } });
    if (!user || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      return res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await user.update({
      passwordHash,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    });
    res.json({ success: true, message: 'Password has been reset successfully' });
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);
    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    const passwordHash = await bcrypt.hash(newPassword, 10);
    await user.update({ passwordHash });
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

const googleLogin = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { idToken, email: clientEmail, fullName: clientName, avatarUrl: clientAvatar } = req.body;
    if (!idToken) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Firebase ID token is required' });
    }

    let verifiedEmail = clientEmail?.toLowerCase().trim();
    let verifiedName = clientName;
    let verifiedAvatar = clientAvatar || null;

    // Verify token with Firebase Identity Toolkit if API key is present
    const firebaseApiKey = process.env.FIREBASE_API_KEY || 'AIzaSyDCw83P9BLcV8ca5-rhdJByI5RQi5FArno';
    try {
      const fbRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        }
      );
      if (fbRes.ok) {
        const fbData = await fbRes.json();
        const fbUser = fbData?.users?.[0];
        if (fbUser?.email) {
          verifiedEmail = fbUser.email.toLowerCase().trim();
          verifiedName = fbUser.displayName || verifiedName || verifiedEmail.split('@')[0];
          verifiedAvatar = fbUser.photoUrl || verifiedAvatar;
        }
      } else {
        await t.rollback();
        return res.status(401).json({ success: false, message: 'Invalid Firebase Google token' });
      }
    } catch {
      // If network lookup fails in restricted environment, require email fallback
      if (!verifiedEmail) {
        await t.rollback();
        return res.status(401).json({ success: false, message: 'Unable to verify Google token' });
      }
    }

    if (!verifiedEmail) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Google account email not found' });
    }

    let user = await User.findOne({
      where: { email: verifiedEmail },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
      transaction: t,
    });

    if (!user) {
      const userRole = await Role.findOne({ where: { name: 'USER' }, transaction: t });
      const randomPasswordHash = await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10);
      user = await User.create(
        {
          roleId: userRole.id,
          email: verifiedEmail,
          passwordHash: randomPasswordHash,
          isVerified: true,
          status: 'ACTIVE',
          lastLoginAt: new Date(),
        },
        { transaction: t }
      );

      await UserProfile.create(
        {
          userId: user.id,
          fullName: verifiedName || verifiedEmail.split('@')[0],
          avatarUrl: verifiedAvatar,
          skills: [],
        },
        { transaction: t }
      );

      await Wallet.create(
        {
          userId: user.id,
          balance: 0,
          totalPurchased: 0,
          totalSpent: 0,
        },
        { transaction: t }
      );

      await Notification.create(
        {
          userId: user.id,
          title: 'Welcome to Workszy!',
          message: 'Signed in with Google. Browse opportunities for free and unlock direct client contacts anytime.',
          type: 'SUCCESS',
          linkUrl: '/opportunities',
        },
        { transaction: t }
      );

      user = await User.findByPk(user.id, {
        include: [
          { model: Role, as: 'role', attributes: ['id', 'name'] },
          { model: UserProfile, as: 'profile' },
          { model: Wallet, as: 'wallet' },
        ],
        transaction: t,
      });
    } else {
      if (user.status === 'SUSPENDED') {
        await t.rollback();
        return res.status(403).json({ success: false, message: 'Account is suspended. Contact support.' });
      }
      await user.update({ lastLoginAt: new Date(), isVerified: true }, { transaction: t });
      if (verifiedAvatar && user.profile && !user.profile.avatarUrl) {
        await user.profile.update({ avatarUrl: verifiedAvatar }, { transaction: t });
      }
    }

    await t.commit();

    const token = signToken(user, user.role.name);
    res.json({
      success: true,
      message: 'Google login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role.name,
          isVerified: user.isVerified,
          fullName: user.profile?.fullName || verifiedName || user.email,
          avatarUrl: user.profile?.avatarUrl || verifiedAvatar,
          walletBalance: user.wallet?.balance ?? 0,
        },
      },
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || '').toLowerCase().trim();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Check Admin model first
    const admin = await Admin.findOne({ where: { email: normalizedEmail } });
    if (admin) {
      if (!admin.isActive) {
        return res.status(403).json({ success: false, message: 'Admin account is deactivated' });
      }
      const valid = await bcrypt.compare(password, admin.passwordHash);
      if (!valid) {
        return res.status(401).json({ success: false, message: 'Invalid admin email or password' });
      }
      await admin.update({ lastLoginAt: new Date() });

      const user = await User.findByPk(admin.userId, {
        include: [
          { model: Role, as: 'role', attributes: ['id', 'name'] },
          { model: UserProfile, as: 'profile' },
          { model: Wallet, as: 'wallet' },
        ],
      });
      if (!user || user.status === 'SUSPENDED') {
        return res.status(403).json({ success: false, message: 'Admin account is suspended' });
      }
      await user.update({ lastLoginAt: new Date() });

      const roleName = admin.role || user.role?.name || 'ADMIN';
      const token = signToken(user, roleName);
      return res.json({
        success: true,
        message: 'Admin login successful',
        data: {
          token,
          user: {
            id: user.id,
            email: admin.email,
            role: roleName,
            isVerified: true,
            fullName: admin.fullName || user.profile?.fullName || admin.email,
            avatarUrl: user.profile?.avatarUrl || null,
            walletBalance: user.wallet?.balance ?? 0,
          },
        },
      });
    }

    // Fallback: check User table for ADMIN / SUPER_ADMIN roles
    const user = await User.findOne({
      where: { email: normalizedEmail },
      include: [
        { model: Role, as: 'role', attributes: ['id', 'name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
    });
    if (!user || !['ADMIN', 'SUPER_ADMIN'].includes(user.role?.name)) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }
    if (user.status === 'SUSPENDED') {
      return res.status(403).json({ success: false, message: 'Admin account is suspended' });
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid admin email or password' });
    }
    await user.update({ lastLoginAt: new Date() });
    const token = signToken(user, user.role.name);
    res.json({
      success: true,
      message: 'Admin login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role.name,
          isVerified: user.isVerified,
          fullName: user.profile?.fullName || user.email,
          avatarUrl: user.profile?.avatarUrl || null,
          walletBalance: user.wallet?.balance ?? 0,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const adminChangePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Role, as: 'role', attributes: ['id', 'name'] }],
    });
    if (!user || !['ADMIN', 'SUPER_ADMIN'].includes(user.role?.name)) {
      return res.status(403).json({ success: false, message: 'Admin access required' });
    }
    const admin = await Admin.findOne({ where: { userId: user.id } });
    const hashToCheck = admin ? admin.passwordHash : user.passwordHash;
    const valid = await bcrypt.compare(currentPassword, hashToCheck);
    if (!valid) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    const nextHash = await bcrypt.hash(newPassword, 10);
    await user.update({ passwordHash: nextHash });
    if (admin) {
      await admin.update({ passwordHash: nextHash });
    }
    res.json({ success: true, message: 'Admin password updated successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  adminLogin,
  adminChangePassword,
  googleLogin,
  me,
  verifyEmail,
  forgotPassword,
  resetPassword,
  changePassword,
};
