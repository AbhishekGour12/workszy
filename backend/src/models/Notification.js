const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Notification = sequelize.define(
    'Notification',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: true, // null = broadcast notification
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      type: {
        type: DataTypes.ENUM('INFO', 'SUCCESS', 'WARNING', 'WALLET', 'OPPORTUNITY'),
        defaultValue: 'INFO',
      },
      isRead: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      linkUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: 'notifications',
      underscored: true,
      timestamps: true,
    }
  );
  return Notification;
};
