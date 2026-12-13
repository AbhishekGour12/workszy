'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. roles
    await queryInterface.createTable('roles', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name: { type: Sequelize.ENUM('USER', 'ADMIN', 'SUPER_ADMIN'), allowNull: false, unique: true },
      description: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 2. users
    await queryInterface.createTable('users', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      role_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'roles', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      password_hash: { type: Sequelize.STRING, allowNull: false },
      is_verified: { type: Sequelize.BOOLEAN, defaultValue: false },
      verification_token: { type: Sequelize.STRING, allowNull: true },
      reset_password_token: { type: Sequelize.STRING, allowNull: true },
      reset_password_expires: { type: Sequelize.DATE, allowNull: true },
      status: { type: Sequelize.ENUM('ACTIVE', 'SUSPENDED'), defaultValue: 'ACTIVE' },
      last_login_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 3. user_profiles
    await queryInterface.createTable('user_profiles', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      full_name: { type: Sequelize.STRING, allowNull: false },
      avatar_url: { type: Sequelize.STRING, allowNull: true },
      phone: { type: Sequelize.STRING, allowNull: true },
      skills: { type: Sequelize.ARRAY(Sequelize.STRING), defaultValue: [] },
      resume_url: { type: Sequelize.STRING, allowNull: true },
      portfolio_url: { type: Sequelize.STRING, allowNull: true },
      linkedin_url: { type: Sequelize.STRING, allowNull: true },
      bio: { type: Sequelize.TEXT, allowNull: true },
      location: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 4. opportunity_categories
    await queryInterface.createTable('opportunity_categories', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name: { type: Sequelize.STRING, allowNull: false, unique: true },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      description: { type: Sequelize.TEXT, allowNull: true },
      icon: { type: Sequelize.STRING, allowNull: true },
      is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 5. skills
    await queryInterface.createTable('skills', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name: { type: Sequelize.STRING, allowNull: false, unique: true },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 6. opportunities
    await queryInterface.createTable('opportunities', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      category_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'opportunity_categories', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      created_by_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      title: { type: Sequelize.STRING, allowNull: false },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      opportunity_type: {
        type: Sequelize.ENUM('JOB', 'FREELANCE', 'INTERNSHIP', 'REMOTE', 'PROJECT'),
        allowNull: false,
        defaultValue: 'JOB',
      },
      employment_type: { type: Sequelize.STRING, allowNull: true, defaultValue: 'Full-Time' },
      short_description: { type: Sequelize.TEXT, allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: false },
      responsibilities: { type: Sequelize.TEXT, allowNull: true },
      requirements: { type: Sequelize.TEXT, allowNull: true },
      experience_level: { type: Sequelize.STRING, allowNull: true },
      compensation_text: { type: Sequelize.STRING, allowNull: true },
      location: { type: Sequelize.STRING, allowNull: true },
      work_mode: { type: Sequelize.ENUM('REMOTE', 'ONSITE', 'HYBRID'), allowNull: false, defaultValue: 'REMOTE' },
      openings_count: { type: Sequelize.INTEGER, defaultValue: 1 },
      deadline: { type: Sequelize.DATE, allowNull: true },
      public_company_name: { type: Sequelize.STRING, allowNull: true },
      company_logo_url: { type: Sequelize.STRING, allowNull: true },
      private_client_name: { type: Sequelize.STRING, allowNull: true },
      private_contact_person: { type: Sequelize.STRING, allowNull: true },
      private_email: { type: Sequelize.STRING, allowNull: true },
      private_phone: { type: Sequelize.STRING, allowNull: true },
      private_whatsapp: { type: Sequelize.STRING, allowNull: true },
      private_application_url: { type: Sequelize.STRING, allowNull: true },
      private_instructions: { type: Sequelize.TEXT, allowNull: true },
      attachment_url: { type: Sequelize.STRING, allowNull: true },
      unlock_cost: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 10 },
      is_featured: { type: Sequelize.BOOLEAN, defaultValue: false },
      status: { type: Sequelize.ENUM('DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED'), defaultValue: 'PUBLISHED' },
      unlocks_count: { type: Sequelize.INTEGER, defaultValue: 0 },
      views_count: { type: Sequelize.INTEGER, defaultValue: 0 },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 7. opportunity_skills
    await queryInterface.createTable('opportunity_skills', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      opportunity_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'opportunities', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      skill_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'skills', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 8. wallets
    await queryInterface.createTable('wallets', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      balance: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      total_purchased: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      total_spent: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      expires_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 9. credit_packages
    await queryInterface.createTable('credit_packages', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name: { type: Sequelize.STRING, allowNull: false },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      description: { type: Sequelize.STRING, allowNull: true },
      price_inr: { type: Sequelize.INTEGER, allowNull: false },
      credits: { type: Sequelize.INTEGER, allowNull: false },
      is_popular: { type: Sequelize.BOOLEAN, defaultValue: false },
      is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
      sort_order: { type: Sequelize.INTEGER, defaultValue: 0 },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 10. payment_orders
    await queryInterface.createTable('payment_orders', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      package_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'credit_packages', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      razorpay_order_id: { type: Sequelize.STRING, allowNull: false, unique: true },
      razorpay_payment_id: { type: Sequelize.STRING, allowNull: true, unique: true },
      razorpay_signature: { type: Sequelize.STRING, allowNull: true },
      amount_inr: { type: Sequelize.INTEGER, allowNull: false },
      credits_amount: { type: Sequelize.INTEGER, allowNull: false },
      currency: { type: Sequelize.STRING, defaultValue: 'INR' },
      status: { type: Sequelize.ENUM('CREATED', 'PAID', 'FAILED', 'REFUNDED'), defaultValue: 'CREATED' },
      idempotency_key: { type: Sequelize.STRING, allowNull: true, unique: true },
      credits_credited: { type: Sequelize.BOOLEAN, defaultValue: false },
      receipt_number: { type: Sequelize.STRING, allowNull: true },
      metadata: { type: Sequelize.JSONB, defaultValue: {} },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 11. wallet_transactions
    await queryInterface.createTable('wallet_transactions', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      wallet_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'wallets', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('CREDIT_PURCHASE', 'OPPORTUNITY_UNLOCK', 'ADMIN_ADJUSTMENT', 'REFUND'),
        allowNull: false,
      },
      direction: { type: Sequelize.ENUM('CREDIT', 'DEBIT'), allowNull: false },
      amount: { type: Sequelize.INTEGER, allowNull: false },
      balance_after: { type: Sequelize.INTEGER, allowNull: false },
      description: { type: Sequelize.STRING, allowNull: false },
      reference_id: { type: Sequelize.STRING, allowNull: true },
      metadata: { type: Sequelize.JSONB, defaultValue: {} },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 12. opportunity_unlocks
    await queryInterface.createTable('opportunity_unlocks', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      opportunity_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'opportunities', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      points_spent: { type: Sequelize.INTEGER, allowNull: false },
      transaction_id: { type: Sequelize.UUID, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
    await queryInterface.addIndex('opportunity_unlocks', ['user_id', 'opportunity_id'], { unique: true });

    // 13. saved_opportunities
    await queryInterface.createTable('saved_opportunities', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      opportunity_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'opportunities', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
    await queryInterface.addIndex('saved_opportunities', ['user_id', 'opportunity_id'], { unique: true });

    // 14. notifications
    await queryInterface.createTable('notifications', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      title: { type: Sequelize.STRING, allowNull: false },
      message: { type: Sequelize.TEXT, allowNull: false },
      type: { type: Sequelize.ENUM('INFO', 'SUCCESS', 'WARNING', 'WALLET', 'OPPORTUNITY'), defaultValue: 'INFO' },
      is_read: { type: Sequelize.BOOLEAN, defaultValue: false },
      link_url: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 15. admin_activity_logs
    await queryInterface.createTable('admin_activity_logs', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      admin_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      action: { type: Sequelize.STRING, allowNull: false },
      entity_type: { type: Sequelize.STRING, allowNull: false },
      entity_id: { type: Sequelize.STRING, allowNull: true },
      details: { type: Sequelize.JSONB, defaultValue: {} },
      ip_address: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 16. support_tickets
    await queryInterface.createTable('support_tickets', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      name: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false },
      subject: { type: Sequelize.STRING, allowNull: false },
      message: { type: Sequelize.TEXT, allowNull: false },
      status: { type: Sequelize.ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'), defaultValue: 'OPEN' },
      admin_reply: { type: Sequelize.TEXT, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });

    // 17. website_settings
    await queryInterface.createTable('website_settings', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      key: { type: Sequelize.STRING, allowNull: false, unique: true },
      value: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
      description: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('website_settings');
    await queryInterface.dropTable('support_tickets');
    await queryInterface.dropTable('admin_activity_logs');
    await queryInterface.dropTable('notifications');
    await queryInterface.dropTable('saved_opportunities');
    await queryInterface.dropTable('opportunity_unlocks');
    await queryInterface.dropTable('wallet_transactions');
    await queryInterface.dropTable('payment_orders');
    await queryInterface.dropTable('credit_packages');
    await queryInterface.dropTable('wallets');
    await queryInterface.dropTable('opportunity_skills');
    await queryInterface.dropTable('opportunities');
    await queryInterface.dropTable('skills');
    await queryInterface.dropTable('opportunity_categories');
    await queryInterface.dropTable('user_profiles');
    await queryInterface.dropTable('users');
    await queryInterface.dropTable('roles');
  },
};
