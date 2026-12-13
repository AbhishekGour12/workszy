const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OpportunityUnlock = sequelize.define(
    'OpportunityUnlock',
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
      pointsSpent: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      transactionId: {
        type: DataTypes.UUID,
        allowNull: true,
      },
    },
    {
      tableName: 'opportunity_unlocks',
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
  return OpportunityUnlock;
};
