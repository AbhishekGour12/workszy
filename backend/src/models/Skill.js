const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Skill = sequelize.define(
    'Skill',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: 'skills',
      underscored: true,
      timestamps: true,
    }
  );
  return Skill;
};
