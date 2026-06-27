const app = require('./src/app');
const config = require('./src/config');
const sequelize = require('./src/config/database');

const PORT = config.port;

async function startServer() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync models (in development, use migrations in production)
    if (config.isDev) {
      await sequelize.sync({ alter: false });
      console.log('✅ Database models synchronized.');
    }

    // Start server
    app.listen(PORT, () => {
      console.log('═══════════════════════════════════════════');
      console.log(`🏥 MedCore HMS API Server`);
      console.log(`   Environment: ${config.nodeEnv}`);
      console.log(`   Port:        ${PORT}`);
      console.log(`   Database:    ${config.db.name}@${config.db.host}:${config.db.port}`);
      console.log(`   Frontend:    ${config.frontendUrl}`);
      console.log(`   Health:      http://localhost:${PORT}/api/v1/health`);
      console.log('═══════════════════════════════════════════');
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error.message);
    process.exit(1);
  }
}

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION:', err);
  process.exit(1);
});

startServer();
