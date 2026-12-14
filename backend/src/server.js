const env = require('./config/env');
const app = require('./app');
const { sequelize, Sequelize } = require('./models');
const { ensureDatabaseReady } = require('./utils/dbBootstrap');

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to PostgreSQL via Sequelize.');
    await ensureDatabaseReady(sequelize, Sequelize);
    app.listen(env.port, () => {
      console.log(`Workszy Backend API running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
