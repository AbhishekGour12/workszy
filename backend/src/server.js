const env = require('./config/env');
const app = require('./app');
const { sequelize } = require('./models');

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to Supabase PostgreSQL via Sequelize.');
    app.listen(env.port, () => {
      console.log(`Workora Backend API running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
