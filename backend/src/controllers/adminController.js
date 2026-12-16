const { Op } = require('sequelize');
const {
  sequelize,
  User,
  Role,
  UserProfile,
  Wallet,
  WalletTransaction,
  PaymentOrder,
  Opportunity,
  OpportunityCategory,
  Skill,
  OpportunitySkill,
  OpportunityUnlock,
  CreditPackage,
  AdminActivityLog,
  SupportTicket,
  WebsiteSetting,
  Notification,
} = require('../models');
const { slugify } = require('../utils/slugify');
const { serializeOpportunity } = require('../utils/opportunitySerializer');

const logAdminAction = async (req, action, entityType, entityId, details = {}, transaction = null) => {
  await AdminActivityLog.create(
    {
      adminId: req.user.id,
      action,
      entityType,
      entityId: entityId ? String(entityId) : null,
      details,
      ipAddress: req.ip,
    },
    transaction ? { transaction } : undefined
  );
};

const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalOpportunities,
      activeOpportunities,
      expiredOpportunities,
      revenueSum,
      creditsSoldSum,
      creditsSpentSum,
      totalUnlocksCount,
      openTicketsCount,
      recentUsers,
      recentPayments,
      topOpportunities,
      recentUnlocks,
      allOpportunities,
      allPaidOrders,
    ] = await Promise.all([
      User.count(),
      Opportunity.count(),
      Opportunity.count({ where: { status: 'PUBLISHED' } }),
      Opportunity.count({ where: { status: 'EXPIRED' } }),
      PaymentOrder.sum('amountInr', { where: { status: 'PAID' } }),
      Wallet.sum('totalPurchased'),
      Wallet.sum('totalSpent'),
      OpportunityUnlock.count(),
      SupportTicket.count({ where: { status: { [Op.in]: ['OPEN', 'IN_PROGRESS'] } } }),
      User.findAll({
        attributes: ['id', 'email', 'status', 'createdAt'],
        include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
        order: [['createdAt', 'DESC']],
        limit: 5,
      }),
      PaymentOrder.findAll({
        where: { status: 'PAID' },
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'email'],
            include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
          },
          { model: CreditPackage, as: 'package', attributes: ['name'] },
        ],
        order: [['createdAt', 'DESC']],
        limit: 6,
      }),
      Opportunity.findAll({
        attributes: ['id', 'title', 'opportunityType', 'unlocksCount', 'unlockCost', 'rating', 'status'],
        order: [['unlocksCount', 'DESC']],
        limit: 6,
      }),
      OpportunityUnlock.findAll({
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'email'],
            include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
          },
          {
            model: Opportunity,
            as: 'opportunity',
            attributes: ['id', 'title', 'opportunityType', 'unlockCost', 'rating'],
          },
        ],
        order: [['createdAt', 'DESC']],
        limit: 8,
      }),
      Opportunity.findAll({ attributes: ['opportunityType', 'status', 'unlockCost', 'unlocksCount'] }),
      PaymentOrder.findAll({
        where: { status: 'PAID' },
        attributes: ['amountInr', 'creditsAmount', 'createdAt'],
        order: [['createdAt', 'ASC']],
        limit: 30,
      }),
    ]);

    const typeCounts = { JOB: 0, FREELANCE: 0, PROJECT: 0, INTERNSHIP: 0, REMOTE: 0 };
    const statusCounts = { PUBLISHED: 0, DRAFT: 0, EXPIRED: 0, ARCHIVED: 0 };
    allOpportunities.forEach((o) => {
      if (typeCounts[o.opportunityType] !== undefined) typeCounts[o.opportunityType] += 1;
      if (statusCounts[o.status] !== undefined) statusCounts[o.status] += 1;
    });

    const trendMap = {};
    allPaidOrders.forEach((p) => {
      const day = new Date(p.createdAt).toISOString().slice(0, 10);
      if (!trendMap[day]) trendMap[day] = { date: day, revenueInr: 0, creditsSold: 0, orders: 0 };
      trendMap[day].revenueInr += p.amountInr || 0;
      trendMap[day].creditsSold += p.creditsAmount || 0;
      trendMap[day].orders += 1;
    });

    res.json({
      success: true,
      data: {
        kpis: {
          totalUsers,
          totalOpportunities,
          activeOpportunities,
          expiredOpportunities,
          totalRevenueInr: revenueSum || 0,
          totalCreditsSold: creditsSoldSum || 0,
          totalCreditsConsumed: creditsSpentSum || 0,
          totalUnlocksCount,
          openTicketsCount,
        },
        charts: {
          opportunitiesByType: Object.entries(typeCounts).map(([name, value]) => ({ name, value })),
          opportunitiesByStatus: Object.entries(statusCounts).map(([name, value]) => ({ name, value })),
          paymentsTrend: Object.values(trendMap).slice(-7),
        },
        recentUsers,
        recentPayments,
        topOpportunities,
        recentUnlocks,
      },
    });
  } catch (error) {
    next(error);
  }
};

// --- Users ---
const listUsers = async (req, res, next) => {
  try {
    const { q, status, role, dateFrom, dateTo, page = 1, limit = 50 } = req.query;
    const where = {};
    if (status && ['ACTIVE', 'SUSPENDED'].includes(status)) {
      where.status = status;
    }
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = end;
      }
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { email: { [Op.iLike]: term } },
        { '$profile.full_name$': { [Op.iLike]: term } },
      ];
    }

    const roleWhere = {};
    if (role && ['USER', 'ADMIN', 'SUPER_ADMIN'].includes(role)) {
      roleWhere.name = role;
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(100, parseInt(limit, 10) || 50);

    const { rows, count } = await User.findAndCountAll({
      where,
      attributes: ['id', 'email', 'isVerified', 'status', 'createdAt', 'lastLoginAt'],
      include: [
        { model: Role, as: 'role', attributes: ['id', 'name'], where: Object.keys(roleWhere).length ? roleWhere : undefined },
        { model: UserProfile, as: 'profile', attributes: ['fullName', 'phone', 'location'] },
        { model: Wallet, as: 'wallet', attributes: ['balance', 'totalPurchased', 'totalSpent'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: pageSize,
      offset: (pageNum - 1) * pageSize,
      subQuery: false,
      distinct: true,
    });

    res.json({
      success: true,
      data: {
        items: rows,
        pagination: { total: count, page: pageNum, limit: pageSize, totalPages: Math.ceil(count / pageSize) },
      },
    });
  } catch (error) {
    next(error);
  }
};

const bulkUserAction = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { ids, action } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'No users selected' });
    }
    const users = await User.findAll({
      where: { id: { [Op.in]: ids } },
      include: [{ model: Role, as: 'role' }],
      transaction: t,
    });
    const safeIds = users.filter((u) => u.role?.name !== 'SUPER_ADMIN' && u.id !== req.user.id).map((u) => u.id);
    if (safeIds.length === 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Cannot modify SUPER_ADMIN or current admin' });
    }

    if (action === 'ACTIVATE') {
      await User.update({ status: 'ACTIVE' }, { where: { id: { [Op.in]: safeIds } }, transaction: t });
    } else if (action === 'SUSPEND') {
      await User.update({ status: 'SUSPENDED' }, { where: { id: { [Op.in]: safeIds } }, transaction: t });
    } else if (action === 'DELETE') {
      await User.destroy({ where: { id: { [Op.in]: safeIds } }, transaction: t });
    } else {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Invalid bulk action' });
    }

    await logAdminAction(req, `BULK_USER_${action}`, 'User', null, { count: safeIds.length, ids: safeIds }, t);
    await t.commit();
    res.json({ success: true, message: `Bulk ${action.toLowerCase()} applied to ${safeIds.length} user(s)` });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const getUserDetail = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ['id', 'email', 'isVerified', 'status', 'createdAt', 'lastLoginAt'],
      include: [
        { model: Role, as: 'role', attributes: ['name'] },
        { model: UserProfile, as: 'profile' },
        { model: Wallet, as: 'wallet' },
      ],
    });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const [unlocks, payments, transactions] = await Promise.all([
      OpportunityUnlock.findAll({
        where: { userId: user.id },
        include: [{ model: Opportunity, as: 'opportunity', attributes: ['id', 'title', 'opportunityType'] }],
        order: [['createdAt', 'DESC']],
      }),
      PaymentOrder.findAll({ where: { userId: user.id }, order: [['createdAt', 'DESC']] }),
      WalletTransaction.findAll({ where: { userId: user.id }, order: [['createdAt', 'DESC']], limit: 20 }),
    ]);

    res.json({ success: true, data: { user, unlocks, payments, transactions } });
  } catch (error) {
    next(error);
  }
};

const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, { include: [{ model: Role, as: 'role' }] });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    if (user.role.name === 'SUPER_ADMIN') {
      return res.status(403).json({ success: false, message: 'Cannot suspend a SUPER_ADMIN' });
    }
    const nextStatus = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await user.update({ status: nextStatus });
    await logAdminAction(req, 'TOGGLE_USER_STATUS', 'User', user.id, { status: nextStatus });
    res.json({ success: true, message: `User status updated to ${nextStatus}`, data: { status: nextStatus } });
  } catch (error) {
    next(error);
  }
};

const adjustUserCredits = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { userId, amount, reason } = req.body;
    const wallet = await Wallet.findOne({ where: { userId }, lock: t.LOCK.UPDATE, transaction: t });
    if (!wallet) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'User wallet not found' });
    }

    const newBalance = wallet.balance + amount;
    if (newBalance < 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'Wallet balance cannot go below 0' });
    }

    await wallet.update(
      {
        balance: newBalance,
        totalPurchased: amount > 0 ? wallet.totalPurchased + amount : wallet.totalPurchased,
      },
      { transaction: t }
    );

    await WalletTransaction.create(
      {
        walletId: wallet.id,
        userId,
        type: 'ADMIN_ADJUSTMENT',
        direction: amount > 0 ? 'CREDIT' : 'DEBIT',
        amount: Math.abs(amount),
        balanceAfter: newBalance,
        description: `Admin adjustment: ${reason}`,
      },
      { transaction: t }
    );

    await Notification.create(
      {
        userId,
        title: 'Wallet Balance Updated',
        message: `${amount > 0 ? '+' : ''}${amount} credits (${reason})`,
        type: 'WALLET',
        linkUrl: '/dashboard/wallet',
      },
      { transaction: t }
    );

    await logAdminAction(req, 'ADJUST_CREDITS', 'Wallet', wallet.id, { userId, amount, reason, newBalance }, t);
    await t.commit();

    res.json({ success: true, message: 'Credits adjusted successfully', data: { balance: newBalance } });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

// --- Opportunities ---
const listAdminOpportunities = async (req, res, next) => {
  try {
    const {
      q,
      status,
      type,
      types,
      workMode,
      isFeatured,
      minCredits,
      maxCredits,
      dateFrom,
      dateTo,
      page = 1,
      limit = 50,
    } = req.query;
    const where = {};
    if (status) where.status = status;
    if (types) {
      where.opportunityType = { [Op.in]: String(types).split(',').filter(Boolean) };
    } else if (type) {
      where.opportunityType = type;
    }
    if (workMode) where.workMode = workMode;
    if (isFeatured === 'true') where.isFeatured = true;
    if (isFeatured === 'false') where.isFeatured = false;
    if (minCredits !== undefined || maxCredits !== undefined) {
      where.unlockCost = {};
      if (minCredits !== undefined && minCredits !== '') where.unlockCost[Op.gte] = Number(minCredits);
      if (maxCredits !== undefined && maxCredits !== '') where.unlockCost[Op.lte] = Number(maxCredits);
    }
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = end;
      }
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { title: { [Op.iLike]: term } },
        { publicCompanyName: { [Op.iLike]: term } },
        { location: { [Op.iLike]: term } },
        { privateClientName: { [Op.iLike]: term } },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(100, parseInt(limit, 10) || 50);

    const { rows, count } = await Opportunity.findAndCountAll({
      where,
      include: [
        { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
        { model: Skill, as: 'skills', attributes: ['id', 'name'], through: { attributes: [] } },
      ],
      order: [['createdAt', 'DESC']],
      limit: pageSize,
      offset: (pageNum - 1) * pageSize,
      distinct: true,
    });

    res.json({
      success: true,
      data: {
        items: rows.map((o) => serializeOpportunity(o, { includePrivateForAdmin: true })),
        pagination: { total: count, page: pageNum, limit: pageSize, totalPages: Math.ceil(count / pageSize) },
      },
    });
  } catch (error) {
    next(error);
  }
};

const createOpportunity = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { skillIds = [], ...body } = req.body;
    const isFreelanceProject = ['FREELANCE', 'PROJECT'].includes(body.opportunityType);
    const opp = await Opportunity.create(
      {
        ...body,
        unlockCost: isFreelanceProject ? (body.unlockCost ?? 15) : 0,
        slug: slugify(body.title),
        createdById: req.user.id,
        deadline: body.deadline ? new Date(body.deadline) : null,
      },
      { transaction: t }
    );

    if (skillIds.length > 0) {
      await OpportunitySkill.bulkCreate(
        skillIds.map((skillId) => ({ opportunityId: opp.id, skillId })),
        { transaction: t }
      );
    }

    await logAdminAction(req, 'CREATE_OPPORTUNITY', 'Opportunity', opp.id, { title: opp.title }, t);
    await t.commit();

    if (opp.status === 'PUBLISHED') {
      const typeLabel = opp.opportunityType ? opp.opportunityType.toLowerCase() : 'opportunity';
      Notification.create({
        userId: null,
        title: `New ${typeLabel} posted on Workszy!`,
        message: opp.publicCompanyName ? `${opp.title} — ${opp.publicCompanyName}` : opp.title,
        type: 'OPPORTUNITY',
        linkUrl: `/opportunities/${opp.id}`,
      }).catch(() => {});
    }

    res.status(201).json({ success: true, message: 'Opportunity created', data: opp });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const updateOpportunity = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const opp = await Opportunity.findByPk(req.params.id, { transaction: t });
    if (!opp) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    const { skillIds, ...body } = req.body;
    const nextType = body.opportunityType || opp.opportunityType;
    const isFreelanceProject = ['FREELANCE', 'PROJECT'].includes(nextType);
    await opp.update(
      {
        ...body,
        unlockCost: isFreelanceProject ? (body.unlockCost !== undefined ? body.unlockCost : opp.unlockCost) : 0,
        deadline: body.deadline !== undefined ? (body.deadline ? new Date(body.deadline) : null) : opp.deadline,
      },
      { transaction: t }
    );

    if (Array.isArray(skillIds)) {
      await OpportunitySkill.destroy({ where: { opportunityId: opp.id }, transaction: t });
      if (skillIds.length > 0) {
        await OpportunitySkill.bulkCreate(
          skillIds.map((skillId) => ({ opportunityId: opp.id, skillId })),
          { transaction: t }
        );
      }
    }

    await logAdminAction(req, 'UPDATE_OPPORTUNITY', 'Opportunity', opp.id, { title: opp.title }, t);
    await t.commit();

    res.json({ success: true, message: 'Opportunity updated', data: opp });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const deleteOpportunity = async (req, res, next) => {
  try {
    const opp = await Opportunity.findByPk(req.params.id);
    if (!opp) return res.status(404).json({ success: false, message: 'Opportunity not found' });
    await opp.destroy();
    await logAdminAction(req, 'DELETE_OPPORTUNITY', 'Opportunity', req.params.id, { title: opp.title });
    res.json({ success: true, message: 'Opportunity deleted' });
  } catch (error) {
    next(error);
  }
};

const bulkDeleteOpportunities = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'No opportunities selected' });
    }
    const deleted = await Opportunity.destroy({ where: { id: { [Op.in]: ids } }, transaction: t });
    await logAdminAction(req, 'BULK_DELETE_OPPORTUNITIES', 'Opportunity', null, { count: deleted, ids }, t);
    await t.commit();
    res.json({ success: true, message: `Deleted ${deleted} opportunity(ies)` });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const bulkUpdateOpportunities = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { ids, updates } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'No opportunities selected' });
    }
    const allowed = {};
    if (updates?.status && ['DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED'].includes(updates.status)) {
      allowed.status = updates.status;
    }
    if (typeof updates?.isFeatured === 'boolean') allowed.isFeatured = updates.isFeatured;
    if (updates?.unlockCost !== undefined && updates.unlockCost !== '') {
      allowed.unlockCost = Math.max(0, Number(updates.unlockCost));
    }
    if (updates?.rating !== undefined && updates.rating !== '') {
      allowed.rating = Math.min(5, Math.max(1, Number(updates.rating)));
    }
    if (updates?.workMode && ['REMOTE', 'ONSITE', 'HYBRID'].includes(updates.workMode)) {
      allowed.workMode = updates.workMode;
    }
    if (Object.keys(allowed).length === 0) {
      await t.rollback();
      return res.status(400).json({ success: false, message: 'No valid update fields provided' });
    }

    const [updatedCount] = await Opportunity.update(allowed, { where: { id: { [Op.in]: ids } }, transaction: t });
    await logAdminAction(req, 'BULK_UPDATE_OPPORTUNITIES', 'Opportunity', null, { count: updatedCount, allowed, ids }, t);
    await t.commit();
    res.json({ success: true, message: `Updated ${updatedCount} opportunity(ies)` });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

// --- Credit Packages ---
const listAdminPackages = async (_req, res, next) => {
  try {
    const packages = await CreditPackage.findAll({ order: [['sortOrder', 'ASC'], ['priceInr', 'ASC']] });
    res.json({ success: true, data: packages });
  } catch (error) {
    next(error);
  }
};

const createPackage = async (req, res, next) => {
  try {
    const pkg = await CreditPackage.create({ ...req.body, slug: slugify(req.body.name) });
    await logAdminAction(req, 'CREATE_PACKAGE', 'CreditPackage', pkg.id, req.body);
    res.status(201).json({ success: true, data: pkg });
  } catch (error) {
    next(error);
  }
};

const updatePackage = async (req, res, next) => {
  try {
    const pkg = await CreditPackage.findByPk(req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    await pkg.update(req.body);
    await logAdminAction(req, 'UPDATE_PACKAGE', 'CreditPackage', pkg.id, req.body);
    res.json({ success: true, data: pkg });
  } catch (error) {
    next(error);
  }
};

const deletePackage = async (req, res, next) => {
  try {
    const pkg = await CreditPackage.findByPk(req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    await pkg.destroy();
    await logAdminAction(req, 'DELETE_PACKAGE', 'CreditPackage', req.params.id);
    res.json({ success: true, message: 'Package deleted' });
  } catch (error) {
    next(error);
  }
};

// --- Categories & Skills ---
const listCategories = async (_req, res, next) => {
  try {
    const categories = await OpportunityCategory.findAll({ order: [['name', 'ASC']] });
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const cat = await OpportunityCategory.create({
      name: req.body.name,
      slug: slugify(req.body.name),
      description: req.body.description || null,
      icon: req.body.icon || 'Briefcase',
      isActive: req.body.isActive ?? true,
    });
    await logAdminAction(req, 'CREATE_CATEGORY', 'OpportunityCategory', cat.id, { name: cat.name });
    res.status(201).json({ success: true, data: cat });
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const cat = await OpportunityCategory.findByPk(req.params.id);
    if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
    await cat.destroy();
    res.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    next(error);
  }
};

const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create({ name: req.body.name, slug: slugify(req.body.name) });
    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    next(error);
  }
};

// --- Transactions & Payments ---
const listAllTransactions = async (req, res, next) => {
  try {
    const { q, type, dateFrom, dateTo } = req.query;
    const where = {};
    if (type) where.transactionType = type;
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = end;
      }
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { description: { [Op.iLike]: term } },
        { '$user.email$': { [Op.iLike]: term } },
      ];
    }

    const items = await WalletTransaction.findAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'email'],
          include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
        },
      ],
      order: [['createdAt', 'DESC']],
      limit: 150,
      subQuery: false,
    });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

const listAllPayments = async (req, res, next) => {
  try {
    const { q, status, dateFrom, dateTo, minAmount, maxAmount } = req.query;
    const where = {};
    if (status) where.status = status;
    if (minAmount !== undefined || maxAmount !== undefined) {
      where.amountInr = {};
      if (minAmount !== undefined && minAmount !== '') where.amountInr[Op.gte] = Number(minAmount);
      if (maxAmount !== undefined && maxAmount !== '') where.amountInr[Op.lte] = Number(maxAmount);
    }
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = end;
      }
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { razorpayOrderId: { [Op.iLike]: term } },
        { razorpayPaymentId: { [Op.iLike]: term } },
        { '$user.email$': { [Op.iLike]: term } },
      ];
    }

    const items = await PaymentOrder.findAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'email'],
          include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
        },
        { model: CreditPackage, as: 'package', attributes: ['name', 'credits'] },
      ],
      order: [['createdAt', 'DESC']],
      limit: 150,
      subQuery: false,
    });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// --- Support & Settings & Audit Logs ---
const listSupportTickets = async (req, res, next) => {
  try {
    const { q, status, dateFrom, dateTo } = req.query;
    const where = {};
    if (status) where.status = status;
    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = end;
      }
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { name: { [Op.iLike]: term } },
        { email: { [Op.iLike]: term } },
        { subject: { [Op.iLike]: term } },
        { message: { [Op.iLike]: term } },
      ];
    }

    const tickets = await SupportTicket.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json({ success: true, data: tickets });
  } catch (error) {
    next(error);
  }
};

const deleteSupportTicket = async (req, res, next) => {
  try {
    const ticket = await SupportTicket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    await ticket.destroy();
    await logAdminAction(req, 'DELETE_TICKET', 'SupportTicket', req.params.id);
    res.json({ success: true, message: 'Contact query deleted' });
  } catch (error) {
    next(error);
  }
};

const bulkDeleteSupportTickets = async (req, res, next) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, message: 'No queries selected' });
    }
    const count = await SupportTicket.destroy({ where: { id: { [Op.in]: ids } } });
    await logAdminAction(req, 'BULK_DELETE_TICKETS', 'SupportTicket', null, { count, ids });
    res.json({ success: true, message: `Deleted ${count} query(ies)` });
  } catch (error) {
    next(error);
  }
};

const updateSupportTicket = async (req, res, next) => {
  try {
    const ticket = await SupportTicket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    await ticket.update({
      status: req.body.status || ticket.status,
      adminReply: req.body.adminReply !== undefined ? req.body.adminReply : ticket.adminReply,
    });
    await logAdminAction(req, 'UPDATE_TICKET', 'SupportTicket', ticket.id, { status: ticket.status });
    res.json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
};

const updateWebsiteSetting = async (req, res, next) => {
  try {
    const { key } = req.params;
    const [setting, created] = await WebsiteSetting.findOrCreate({
      where: { key },
      defaults: { key, value: req.body.value, description: req.body.description || '' },
    });
    if (!created) {
      await setting.update({ value: req.body.value });
    }
    await logAdminAction(req, 'UPDATE_SETTING', 'WebsiteSetting', key);
    res.json({ success: true, data: setting });
  } catch (error) {
    next(error);
  }
};

const listActivityLogs = async (_req, res, next) => {
  try {
    const logs = await AdminActivityLog.findAll({
      include: [
        {
          model: User,
          as: 'admin',
          attributes: ['id', 'email'],
          include: [{ model: UserProfile, as: 'profile', attributes: ['fullName'] }],
        },
      ],
      order: [['createdAt', 'DESC']],
      limit: 100,
    });
    res.json({ success: true, data: logs });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  listUsers,
  getUserDetail,
  toggleUserStatus,
  bulkUserAction,
  adjustUserCredits,
  listAdminOpportunities,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
  bulkDeleteOpportunities,
  bulkUpdateOpportunities,
  listAdminPackages,
  createPackage,
  updatePackage,
  deletePackage,
  listCategories,
  createCategory,
  deleteCategory,
  createSkill,
  listAllTransactions,
  listAllPayments,
  listSupportTickets,
  updateSupportTicket,
  deleteSupportTicket,
  bulkDeleteSupportTickets,
  updateWebsiteSetting,
  listActivityLogs,
};
