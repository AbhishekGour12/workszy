const { Sequelize } = require('sequelize');
const envConfig = require('../config/env');

const sequelize = new Sequelize(envConfig.databaseUrl, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  logging: false,
});

const Role = require('./Role')(sequelize);
const User = require('./User')(sequelize);
const Admin = require('./Admin')(sequelize);
const UserProfile = require('./UserProfile')(sequelize);
const OpportunityCategory = require('./OpportunityCategory')(sequelize);
const Skill = require('./Skill')(sequelize);
const Opportunity = require('./Opportunity')(sequelize);
const OpportunitySkill = require('./OpportunitySkill')(sequelize);
const Wallet = require('./Wallet')(sequelize);
const CreditPackage = require('./CreditPackage')(sequelize);
const PaymentOrder = require('./PaymentOrder')(sequelize);
const WalletTransaction = require('./WalletTransaction')(sequelize);
const OpportunityUnlock = require('./OpportunityUnlock')(sequelize);
const SavedOpportunity = require('./SavedOpportunity')(sequelize);
const Notification = require('./Notification')(sequelize);
const AdminActivityLog = require('./AdminActivityLog')(sequelize);
const SupportTicket = require('./SupportTicket')(sequelize);
const WebsiteSetting = require('./WebsiteSetting')(sequelize);
const PushSubscription = require('./PushSubscription')(sequelize);

// Associations
Role.hasMany(User, { foreignKey: 'roleId', as: 'users' });
User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });

User.hasOne(UserProfile, { foreignKey: 'userId', as: 'profile', onDelete: 'CASCADE' });
UserProfile.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasOne(Wallet, { foreignKey: 'userId', as: 'wallet', onDelete: 'CASCADE' });
Wallet.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Wallet.hasMany(WalletTransaction, { foreignKey: 'walletId', as: 'transactions', onDelete: 'CASCADE' });
WalletTransaction.belongsTo(Wallet, { foreignKey: 'walletId', as: 'wallet' });

User.hasMany(WalletTransaction, { foreignKey: 'userId', as: 'walletTransactions' });
WalletTransaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(PaymentOrder, { foreignKey: 'userId', as: 'paymentOrders' });
PaymentOrder.belongsTo(User, { foreignKey: 'userId', as: 'user' });

CreditPackage.hasMany(PaymentOrder, { foreignKey: 'packageId', as: 'paymentOrders' });
PaymentOrder.belongsTo(CreditPackage, { foreignKey: 'packageId', as: 'package' });

OpportunityCategory.hasMany(Opportunity, { foreignKey: 'categoryId', as: 'opportunities' });
Opportunity.belongsTo(OpportunityCategory, { foreignKey: 'categoryId', as: 'category' });

User.hasMany(Opportunity, { foreignKey: 'createdById', as: 'createdOpportunities' });
Opportunity.belongsTo(User, { foreignKey: 'createdById', as: 'creator' });

Opportunity.belongsToMany(Skill, {
  through: OpportunitySkill,
  foreignKey: 'opportunityId',
  otherKey: 'skillId',
  as: 'skills',
});
Skill.belongsToMany(Opportunity, {
  through: OpportunitySkill,
  foreignKey: 'skillId',
  otherKey: 'opportunityId',
  as: 'opportunities',
});

User.hasMany(OpportunityUnlock, { foreignKey: 'userId', as: 'unlocks', onDelete: 'CASCADE' });
OpportunityUnlock.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Opportunity.hasMany(OpportunityUnlock, { foreignKey: 'opportunityId', as: 'unlocks', onDelete: 'CASCADE' });
OpportunityUnlock.belongsTo(Opportunity, { foreignKey: 'opportunityId', as: 'opportunity' });

User.hasMany(SavedOpportunity, { foreignKey: 'userId', as: 'savedOpportunities', onDelete: 'CASCADE' });
SavedOpportunity.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Opportunity.hasMany(SavedOpportunity, { foreignKey: 'opportunityId', as: 'savedByUsers', onDelete: 'CASCADE' });
SavedOpportunity.belongsTo(Opportunity, { foreignKey: 'opportunityId', as: 'opportunity' });

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(AdminActivityLog, { foreignKey: 'adminId', as: 'activityLogs' });
AdminActivityLog.belongsTo(User, { foreignKey: 'adminId', as: 'admin' });

User.hasOne(Admin, { foreignKey: 'userId', as: 'adminAccount', onDelete: 'CASCADE' });
Admin.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(SupportTicket, { foreignKey: 'userId', as: 'supportTickets' });
SupportTicket.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(PushSubscription, { foreignKey: 'userId', as: 'pushSubscriptions', onDelete: 'CASCADE' });
PushSubscription.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Notification.afterCreate((notification) => {
  setImmediate(() => {
    try {
      const { sendPushToUser, sendPushToAll } = require('../services/pushService');
      const payload = {
        title: notification.title,
        body: notification.message,
        url: notification.linkUrl || '/dashboard/notifications',
        tag: `workszy-${notification.type || 'info'}-${notification.id}`,
      };
      if (notification.userId) {
        sendPushToUser(notification.userId, payload);
      } else {
        sendPushToAll(payload);
      }
    } catch (err) {
      console.error('[Notification.afterCreate] push dispatch failed:', err.message);
    }
  });
});

module.exports = {
  sequelize,
  Sequelize,
  Role,
  User,
  Admin,
  UserProfile,
  OpportunityCategory,
  Skill,
  Opportunity,
  OpportunitySkill,
  Wallet,
  CreditPackage,
  PaymentOrder,
  WalletTransaction,
  OpportunityUnlock,
  SavedOpportunity,
  Notification,
  AdminActivityLog,
  SupportTicket,
  WebsiteSetting,
  PushSubscription,
};
