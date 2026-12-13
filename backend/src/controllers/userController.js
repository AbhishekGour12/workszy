const { Op } = require('sequelize');
const { UserProfile, User, Role, Notification, SupportTicket, Wallet, OpportunityUnlock, SavedOpportunity } = require('../models');

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'email', 'isVerified', 'status', 'createdAt'],
      include: [
        { model: Role, as: 'role', attributes: ['name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
    });
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const [profile] = await UserProfile.findOrCreate({
      where: { userId: req.user.id },
      defaults: { userId: req.user.id, fullName: req.body.fullName || req.user.email },
    });

    await profile.update({
      fullName: req.body.fullName ?? profile.fullName,
      phone: req.body.phone !== undefined ? req.body.phone : profile.phone,
      skills: req.body.skills !== undefined ? req.body.skills : profile.skills,
      portfolioUrl: req.body.portfolioUrl !== undefined ? req.body.portfolioUrl : profile.portfolioUrl,
      linkedinUrl: req.body.linkedinUrl !== undefined ? req.body.linkedinUrl : profile.linkedinUrl,
      bio: req.body.bio !== undefined ? req.body.bio : profile.bio,
      location: req.body.location !== undefined ? req.body.location : profile.location,
    });

    res.json({ success: true, message: 'Profile updated', data: profile });
  } catch (error) {
    next(error);
  }
};

const uploadResumeFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No resume file uploaded' });
    }
    const fileUrl = `/uploads/resumes/${req.file.filename}`;
    await UserProfile.update({ resumeUrl: fileUrl }, { where: { userId: req.user.id } });
    res.json({ success: true, message: 'Resume uploaded successfully', data: { resumeUrl: fileUrl } });
  } catch (error) {
    next(error);
  }
};

const uploadAvatarFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded' });
    }
    const fileUrl = `/uploads/avatars/${req.file.filename}`;
    await UserProfile.update({ avatarUrl: fileUrl }, { where: { userId: req.user.id } });
    res.json({ success: true, message: 'Profile photo updated', data: { avatarUrl: fileUrl } });
  } catch (error) {
    next(error);
  }
};

const getDashboardSummary = async (req, res, next) => {
  try {
    const [wallet, unlockedCount, savedCount] = await Promise.all([
      Wallet.findOne({ where: { userId: req.user.id } }),
      OpportunityUnlock.count({ where: { userId: req.user.id } }),
      SavedOpportunity.count({ where: { userId: req.user.id } }),
    ]);

    res.json({
      success: true,
      data: {
        walletBalance: wallet?.balance ?? 0,
        totalPurchased: wallet?.totalPurchased ?? 0,
        totalSpent: wallet?.totalSpent ?? 0,
        unlockedCount,
        savedCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.findAll({
      where: {
        [Op.or]: [{ userId: req.user.id }, { userId: null }],
      },
      order: [['createdAt', 'DESC']],
      limit: 30,
    });
    res.json({ success: true, data: notifications });
  } catch (error) {
    next(error);
  }
};

const markNotificationRead = async (req, res, next) => {
  try {
    if (req.params.id === 'all') {
      await Notification.update({ isRead: true }, { where: { userId: req.user.id } });
    } else {
      await Notification.update({ isRead: true }, { where: { id: req.params.id, userId: req.user.id } });
    }
    res.json({ success: true, message: 'Notifications updated' });
  } catch (error) {
    next(error);
  }
};

const createSupportTicket = async (req, res, next) => {
  try {
    const ticket = await SupportTicket.create({
      userId: req.user ? req.user.id : null,
      name: req.body.name,
      email: req.body.email,
      subject: req.body.subject,
      message: req.body.message,
    });
    res.status(201).json({ success: true, message: 'Support request submitted', data: ticket });
  } catch (error) {
    next(error);
  }
};

const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, data: tickets });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadResumeFile,
  uploadAvatarFile,
  getDashboardSummary,
  getNotifications,
  markNotificationRead,
  createSupportTicket,
  getMyTickets,
};
