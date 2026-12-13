const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SavedOpportunity = sequelize.define(
    'SavedOpportunity',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      opportunityId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      tableName: 'saved_opportunities',
      underscored: true,
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['user_id', 'opportunity_id'],
        },
      ],
    }
  );
  return SavedOpportunity;
};
