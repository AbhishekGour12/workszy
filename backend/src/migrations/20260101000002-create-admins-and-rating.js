'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('admins', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      full_name: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'Workora Admin',
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      password_hash: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      role: {
        type: Sequelize.ENUM('ADMIN', 'SUPER_ADMIN'),
        defaultValue: 'SUPER_ADMIN',
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      last_login_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });

    const tableDesc = await queryInterface.describeTable('opportunities');
    if (!tableDesc.rating) {
      await queryInterface.addColumn('opportunities', 'rating', {
        type: Sequelize.FLOAT,
        allowNull: false,
        defaultValue: 5.0,
      });
    }
  },

  async down(queryInterface) {
    const tableDesc = await queryInterface.describeTable('opportunities');
    if (tableDesc.rating) {
      await queryInterface.removeColumn('opportunities', 'rating');
    }
    await queryInterface.dropTable('admins');
  },
};
