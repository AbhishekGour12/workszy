const { Op } = require('sequelize');
const {
  sequelize,
  Opportunity,
  OpportunityCategory,
  Skill,
  OpportunityUnlock,
  SavedOpportunity,
  Wallet,
  WalletTransaction,
  Notification,
} = require('../models');
const { serializeOpportunity } = require('../utils/opportunitySerializer');

const listOpportunities = async (req, res, next) => {
  try {
    const {
      q,
      type,
      workMode,
      category,
      sort = 'newest',
      featured,
      page = 1,
      limit = 12,
    } = req.query;

    const where = { status: 'PUBLISHED' };

    if (type && type !== 'ALL') {
      if (type === 'REMOTE') {
        where.workMode = 'REMOTE';
      } else {
        where.opportunityType = type;
      }
    }

    if (workMode && ['REMOTE', 'ONSITE', 'HYBRID'].includes(workMode)) {
      where.workMode = workMode;
    }

    if (featured === 'true') {
      where.isFeatured = true;
    }

    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      where[Op.or] = [
        { title: { [Op.iLike]: term } },
        { shortDescription: { [Op.iLike]: term } },
        { publicCompanyName: { [Op.iLike]: term } },
        { location: { [Op.iLike]: term } },
      ];
    }

    const categoryInclude = {
      model: OpportunityCategory,
      as: 'category',
      attributes: ['id', 'name', 'slug', 'icon'],
      ...(category ? { where: { slug: category } } : {}),
    };

    const order =
      sort === 'cost_asc'
        ? [['unlockCost', 'ASC']]
        : sort === 'cost_desc'
        ? [['unlockCost', 'DESC']]
        : sort === 'popular'
        ? [['unlocksCount', 'DESC']]
        : [['createdAt', 'DESC']];

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
    const offset = (pageNum - 1) * pageSize;

    const { rows, count } = await Opportunity.findAndCountAll({
      where,
      include: [
        categoryInclude,
        { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
      ],
      order,
      limit: pageSize,
      offset,
      distinct: true,
    });

    let unlockedIds = new Set();
    let savedIds = new Set();

    if (req.user) {
      const oppIds = rows.map((r) => r.id);
      if (oppIds.length > 0) {
        const [unlocks, saves] = await Promise.all([
          OpportunityUnlock.findAll({
            where: { userId: req.user.id, opportunityId: oppIds },
            attributes: ['opportunityId'],
          }),
          SavedOpportunity.findAll({
            where: { userId: req.user.id, opportunityId: oppIds },
            attributes: ['opportunityId'],
          }),
        ]);
        unlockedIds = new Set(unlocks.map((u) => u.opportunityId));
        savedIds = new Set(saves.map((s) => s.opportunityId));
      }
    }

    const items = rows.map((opp) =>
      serializeOpportunity(opp, {
        isUnlocked: unlockedIds.has(opp.id),
        isSaved: savedIds.has(opp.id),
      })
    );

    res.json({
      success: true,
      data: {
        items,
        pagination: {
          total: count,
          page: pageNum,
          limit: pageSize,
          totalPages: Math.ceil(count / pageSize),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getOpportunityById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    const opp = await Opportunity.findOne({
      where: isUuid ? { id } : { slug: id },
      include: [
        { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug', 'icon'] },
        { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
      ],
    });

    if (!opp || (opp.status !== 'PUBLISHED' && (!req.user || req.user.role.name === 'USER'))) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    await opp.increment('viewsCount', { by: 1 });

    let isUnlocked = false;
    let isSaved = false;

    if (req.user) {
      const [unlock, save] = await Promise.all([
        OpportunityUnlock.findOne({ where: { userId: req.user.id, opportunityId: opp.id } }),
        SavedOpportunity.findOne({ where: { userId: req.user.id, opportunityId: opp.id } }),
      ]);
      isUnlocked = Boolean(unlock);
      isSaved = Boolean(save);
    }

    res.json({
      success: true,
      data: serializeOpportunity(opp, { isUnlocked, isSaved }),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Atomic, race-condition-safe opportunity unlock.
 * Never deducts twice for the same user + opportunity.
 */
const unlockOpportunity = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { id } = req.params;
    const opp = await Opportunity.findByPk(id, {
      include: [
        { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
        { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
      ],
      transaction: t,
    });

    if (!opp || opp.status !== 'PUBLISHED') {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Opportunity not found or unavailable' });
    }

    const isFreelanceProject = ['FREELANCE', 'PROJECT'].includes(opp.opportunityType);
    if (!isFreelanceProject || opp.unlockCost <= 0) {
      const wallet = await Wallet.findOne({ where: { userId: req.user.id }, transaction: t });
      await t.commit();
      return res.json({
        success: true,
        alreadyUnlocked: true,
        message: 'This listing is free to apply — no credits deducted.',
        data: {
          opportunity: serializeOpportunity(opp, { isUnlocked: true }),
          walletBalance: wallet?.balance ?? 0,
        },
      });
    }

    // Lock the user's wallet row for update to prevent concurrent double-spend
    const wallet = await Wallet.findOne({
      where: { userId: req.user.id },
      lock: t.LOCK.UPDATE,
      transaction: t,
    });

    if (!wallet) {
      await t.rollback();
      return res.status(404).json({ success: false, message: 'Wallet not found' });
    }

    // Check if already unlocked
    const existingUnlock = await OpportunityUnlock.findOne({
      where: { userId: req.user.id, opportunityId: opp.id },
      transaction: t,
    });

    if (existingUnlock) {
      await t.commit();
      return res.json({
        success: true,
        alreadyUnlocked: true,
        message: 'Opportunity already unlocked',
        data: {
          opportunity: serializeOpportunity(opp, { isUnlocked: true }),
          walletBalance: wallet.balance,
        },
      });
    }

    if (wallet.balance < opp.unlockCost) {
      await t.rollback();
      return res.status(402).json({
        success: false,
        code: 'INSUFFICIENT_CREDITS',
        message: `Insufficient credits. You need ${opp.unlockCost} pts, but have ${wallet.balance} pts.`,
        requiredCredits: opp.unlockCost,
        currentBalance: wallet.balance,
      });
    }

    const newBalance = wallet.balance - opp.unlockCost;
    await wallet.update(
      {
        balance: newBalance,
        totalSpent: wallet.totalSpent + opp.unlockCost,
      },
      { transaction: t }
    );

    const tx = await WalletTransaction.create(
      {
        walletId: wallet.id,
        userId: req.user.id,
        type: 'OPPORTUNITY_UNLOCK',
        direction: 'DEBIT',
        amount: opp.unlockCost,
        balanceAfter: newBalance,
        description: `Unlocked contact details for "${opp.title}"`,
        referenceId: opp.id,
      },
      { transaction: t }
    );

    await OpportunityUnlock.create(
      {
        userId: req.user.id,
        opportunityId: opp.id,
        pointsSpent: opp.unlockCost,
        transactionId: tx.id,
      },
      { transaction: t }
    );

    await opp.increment('unlocksCount', { by: 1, transaction: t });

    await Notification.create(
      {
        userId: req.user.id,
        title: 'Opportunity Unlocked',
        message: `You unlocked "${opp.title}" for ${opp.unlockCost} credits.`,
        type: 'OPPORTUNITY',
        linkUrl: `/opportunities/${opp.id}`,
      },
      { transaction: t }
    );

    await t.commit();

    res.json({
      success: true,
      alreadyUnlocked: false,
      message: 'Opportunity unlocked successfully!',
      data: {
        opportunity: serializeOpportunity(opp, { isUnlocked: true }),
        walletBalance: newBalance,
      },
    });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

const getUnlockedOpportunities = async (req, res, next) => {
  try {
    const unlocks = await OpportunityUnlock.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Opportunity,
          as: 'opportunity',
          include: [
            { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
            { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    const items = unlocks
      .filter((u) => u.opportunity)
      .map((u) => ({
        unlockId: u.id,
        unlockedAt: u.createdAt,
        pointsSpent: u.pointsSpent,
        opportunity: serializeOpportunity(u.opportunity, { isUnlocked: true }),
      }));

    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

const toggleSaveOpportunity = async (req, res, next) => {
  try {
    const { id } = req.params;
    const opp = await Opportunity.findByPk(id);
    if (!opp) {
      return res.status(404).json({ success: false, message: 'Opportunity not found' });
    }

    const existing = await SavedOpportunity.findOne({
      where: { userId: req.user.id, opportunityId: id },
    });

    if (existing) {
      await existing.destroy();
      return res.json({ success: true, saved: false, message: 'Removed from saved opportunities' });
    }

    await SavedOpportunity.create({ userId: req.user.id, opportunityId: id });
    res.json({ success: true, saved: true, message: 'Saved to your dashboard' });
  } catch (error) {
    next(error);
  }
};

const getSavedOpportunities = async (req, res, next) => {
  try {
    const saves = await SavedOpportunity.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Opportunity,
          as: 'opportunity',
          include: [
            { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
            { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    const oppIds = saves.filter((s) => s.opportunity).map((s) => s.opportunity.id);
    const unlocks = oppIds.length
      ? await OpportunityUnlock.findAll({
          where: { userId: req.user.id, opportunityId: oppIds },
          attributes: ['opportunityId'],
        })
      : [];
    const unlockedIds = new Set(unlocks.map((u) => u.opportunityId));

    const items = saves
      .filter((s) => s.opportunity)
      .map((s) =>
        serializeOpportunity(s.opportunity, {
          isUnlocked: unlockedIds.has(s.opportunity.id),
          isSaved: true,
        })
      );

    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listOpportunities,
  getOpportunityById,
  unlockOpportunity,
  getUnlockedOpportunities,
  toggleSaveOpportunity,
  getSavedOpportunities,
};
