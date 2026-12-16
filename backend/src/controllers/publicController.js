const {
  Opportunity,
  OpportunityCategory,
  Skill,
  CreditPackage,
  WebsiteSetting,
  PushSubscription,
} = require('../models');
const { serializeOpportunity } = require('../utils/opportunitySerializer');
const { getVapidPublicKey } = require('../services/pushService');

const getHomepageData = async (_req, res, next) => {
  try {
    const [latestJobs, freelanceProjects, latestInternships, categories, packages, settingsRows] = await Promise.all([
      Opportunity.findAll({
        where: { status: 'PUBLISHED', opportunityType: 'JOB' },
        include: [
          { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
          { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
        ],
        order: [['createdAt', 'DESC']],
        limit: 4,
      }),
      Opportunity.findAll({
        where: { status: 'PUBLISHED', opportunityType: ['FREELANCE', 'PROJECT'] },
        include: [
          { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
          { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
        ],
        order: [['createdAt', 'DESC']],
        limit: 4,
      }),
      Opportunity.findAll({
        where: { status: 'PUBLISHED', opportunityType: 'INTERNSHIP' },
        include: [
          { model: OpportunityCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
          { model: Skill, as: 'skills', attributes: ['id', 'name', 'slug'], through: { attributes: [] } },
        ],
        order: [['createdAt', 'DESC']],
        limit: 2,
      }),
      OpportunityCategory.findAll({ where: { isActive: true }, order: [['name', 'ASC']] }),
      CreditPackage.findAll({ where: { isActive: true }, order: [['sortOrder', 'ASC']] }),
      WebsiteSetting.findAll(),
    ]);

    const settings = {};
    settingsRows.forEach((r) => {
      settings[r.key] = r.value;
    });

    res.json({
      success: true,
      data: {
        latestJobs: latestJobs.map((o) => serializeOpportunity(o)),
        freelanceProjects: freelanceProjects.map((o) => serializeOpportunity(o)),
        latestInternships: latestInternships.map((o) => serializeOpportunity(o)),
        categories,
        packages,
        settings,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getCategoriesAndSkills = async (_req, res, next) => {
  try {
    const [categories, skills] = await Promise.all([
      OpportunityCategory.findAll({ where: { isActive: true }, order: [['name', 'ASC']] }),
      Skill.findAll({ order: [['name', 'ASC']] }),
    ]);
    res.json({ success: true, data: { categories, skills } });
  } catch (error) {
    next(error);
  }
};

const getPublicSettings = async (_req, res, next) => {
  try {
    const rows = await WebsiteSetting.findAll();
    const settings = {};
    rows.forEach((r) => {
      settings[r.key] = r.value;
    });
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};

const getPushVapidKey = async (_req, res, next) => {
  try {
    const publicKey = await getVapidPublicKey();
    res.json({ success: true, data: { publicKey } });
  } catch (error) {
    next(error);
  }
};

const subscribePush = async (req, res, next) => {
  try {
    const { endpoint, keys } = req.body || {};
    if (!endpoint || !keys?.p256dh || !keys?.auth) {
      return res.status(400).json({ success: false, message: 'Invalid push subscription payload' });
    }

    const userId = req.user ? req.user.id : null;
    const userAgent = req.headers['user-agent'] || null;

    const existing = await PushSubscription.findOne({ where: { endpoint } });
    if (existing) {
      await existing.update({
        userId: userId || existing.userId,
        p256dh: keys.p256dh,
        auth: keys.auth,
        userAgent,
      });
    } else {
      await PushSubscription.create({
        userId,
        endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
        userAgent,
      });
    }

    res.json({ success: true, message: 'Push subscription saved' });
  } catch (error) {
    next(error);
  }
};

const unsubscribePush = async (req, res, next) => {
  try {
    const { endpoint } = req.body || {};
    if (endpoint) {
      await PushSubscription.destroy({ where: { endpoint } });
    }
    res.json({ success: true, message: 'Push subscription removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHomepageData,
  getCategoriesAndSkills,
  getPublicSettings,
  getPushVapidKey,
  subscribePush,
  unsubscribePush,
};
