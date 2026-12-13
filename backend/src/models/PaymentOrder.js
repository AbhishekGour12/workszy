const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const PaymentOrder = sequelize.define(
    'PaymentOrder',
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
      packageId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      razorpayOrderId: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      razorpayPaymentId: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      razorpaySignature: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      amountInr: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      creditsAmount: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      currency: {
        type: DataTypes.STRING,
        defaultValue: 'INR',
      },
      status: {
        type: DataTypes.ENUM('CREATED', 'PAID', 'FAILED', 'REFUNDED'),
        defaultValue: 'CREATED',
      },
      idempotencyKey: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      creditsCredited: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      receiptNumber: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSONB,
        defaultValue: {},
      },
    },
    {
      tableName: 'payment_orders',
      underscored: true,
      timestamps: true,
    }
  );
  return PaymentOrder;
};
