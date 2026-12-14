'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    const email = 'admin@gmail.com';
    const passwordHash = await bcrypt.hash('123456', 10);

    const [roles] = await queryInterface.sequelize.query(
      "SELECT id FROM roles WHERE name = 'SUPER_ADMIN' LIMIT 1"
    );
    let superAdminRoleId = roles[0]?.id;
    if (!superAdminRoleId) {
      const [adminRoles] = await queryInterface.sequelize.query(
        "SELECT id FROM roles WHERE name = 'ADMIN' LIMIT 1"
      );
      superAdminRoleId = adminRoles[0]?.id;
    }

    const [existingUsers] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE email = '${email}' LIMIT 1`
    );

    let userId = existingUsers[0]?.id;
    if (!userId) {
      userId = uuidv4();
      await queryInterface.bulkInsert('users', [
        {
          id: userId,
          role_id: superAdminRoleId,
          email,
          password_hash: passwordHash,
          is_verified: true,
          status: 'ACTIVE',
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]);
      await queryInterface.bulkInsert('user_profiles', [
        {
          id: uuidv4(),
          user_id: userId,
          full_name: 'Workszy Admin',
          skills: Sequelize.literal('ARRAY[]::VARCHAR[]'),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]);
      await queryInterface.bulkInsert('wallets', [
        {
          id: uuidv4(),
          user_id: userId,
          balance: 9999,
          total_purchased: 9999,
          total_spent: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]);
    } else {
      await queryInterface.sequelize.query(
        `UPDATE users SET password_hash = '${passwordHash}', role_id = '${superAdminRoleId}', status = 'ACTIVE', is_verified = true WHERE id = '${userId}'`
      );
    }

    const [existingAdmins] = await queryInterface.sequelize.query(
      `SELECT id FROM admins WHERE email = '${email}' LIMIT 1`
    );
    if (!existingAdmins[0]) {
      await queryInterface.bulkInsert('admins', [
        {
          id: uuidv4(),
          user_id: userId,
          full_name: 'Workszy Admin',
          email,
          password_hash: passwordHash,
          role: 'SUPER_ADMIN',
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]);
    } else {
      await queryInterface.sequelize.query(
        `UPDATE admins SET password_hash = '${passwordHash}', is_active = true WHERE email = '${email}'`
      );
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('admins', { email: 'admin@gmail.com' });
  },
};
