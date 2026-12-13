const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Opportunity = sequelize.define(
    'Opportunity',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      createdById: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      opportunityType: {
        type: DataTypes.ENUM('JOB', 'FREELANCE', 'INTERNSHIP', 'REMOTE', 'PROJECT'),
        allowNull: false,
        defaultValue: 'JOB',
      },
      employmentType: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'Full-Time',
      },
      shortDescription: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      responsibilities: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      requirements: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      experienceLevel: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      compensationText: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      workMode: {
        type: DataTypes.ENUM('REMOTE', 'ONSITE', 'HYBRID'),
        allowNull: false,
        defaultValue: 'REMOTE',
      },
      openingsCount: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      deadline: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      publicCompanyName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      companyLogoUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      // Restricted Private Fields — NEVER returned in public/unauthenticated responses
      privateClientName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privateContactPerson: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privateEmail: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privatePhone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privateWhatsapp: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privateApplicationUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privateInstructions: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      attachmentUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      unlockCost: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10,
      },
      rating: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 5.0,
      },
      isFeatured: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      status: {
        type: DataTypes.ENUM('DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED'),
        defaultValue: 'PUBLISHED',
      },
      unlocksCount: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      viewsCount: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
    },
    {
      tableName: 'opportunities',
      underscored: true,
      timestamps: true,
    }
  );
  return Opportunity;
};
