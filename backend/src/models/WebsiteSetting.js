const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const WebsiteSetting = sequelize.define(
    'WebsiteSetting',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      value: {
        type: DataTypes.JSONB,
        allowNull: false,
        defaultValue: {},
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'website_settings',
      underscored: true,
      timestamps: true,
    }
  );
  return WebsiteSetting;
};
