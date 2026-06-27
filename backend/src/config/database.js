const { Sequelize } = require('sequelize');
const config = require('./index');

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: 'mysql',
  pool: config.db.pool,
  logging: config.isDev ? console.log : false,
  define: {
    timestamps: true,
    underscored: true,
    paranoid: true, // soft deletes by default
    charset: 'utf8mb4',
    collate: 'utf8mb4_general_ci',
  },
  dialectOptions: {
    dateStrings: true,
    typeCast: true,
  },
});

module.exports = sequelize;
