const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Appointment = sequelize.define('Appointment', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  patient_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  doctor_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  appointment_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  time_slot: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Scheduled', 'In-Progress', 'Completed', 'Cancelled', 'No-Show'),
    defaultValue: 'Scheduled',
  },
  type: {
    type: DataTypes.ENUM('Online', 'In-Person'),
    defaultValue: 'In-Person',
  },
  reason: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: 'appointments',
});

module.exports = Appointment;
