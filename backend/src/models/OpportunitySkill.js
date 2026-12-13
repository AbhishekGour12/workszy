const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OpportunitySkill = sequelize.define(
    'OpportunitySkill',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      opportunityId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      skillId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      tableName: 'opportunity_skills',
      underscored: true,
      timestamps: true,
    }
  );
  return OpportunitySkill;
};
