const {
  Opportunity,
  OpportunityCategory,
  Skill,
  CreditPackage,
  WebsiteSetting,
} = require('../models');
const { serializeOpportunity } = require('../utils/opportunitySerializer');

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

module.exports = {
  getHomepageData,
  getCategoriesAndSkills,
  getPublicSettings,
};
