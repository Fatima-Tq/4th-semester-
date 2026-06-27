const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EMR = sequelize.define('EMR', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  patient_id: {
    type: DataTypes.CHAR(36),
    allowNull: false,
  },
  doctor_id: {
    type: DataTypes.CHAR(36),
    allowNull: false,
  },
  symptoms: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  diagnosis: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  prescription: {
    type: DataTypes.TEXT,
  },
  notes: {
    type: DataTypes.TEXT,
  },
  visit_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
}, {
  tableName: 'emr_records',
});

module.exports = EMR;
