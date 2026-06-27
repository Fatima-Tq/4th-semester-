const User = require('./User');
const Role = require('./Role');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const Appointment = require('./Appointment');
const Department = require('./Department');
const Shift = require('./Shift');
const Invoice = require('./Invoice');
const Inventory = require('./Inventory');
const EMR = require('./EMR');
const Message = require('./Message');

// User <-> Role
User.belongsTo(Role, { foreignKey: 'role_id', as: 'role' });
Role.hasMany(User, { foreignKey: 'role_id', as: 'users' });

// User <-> Patient
Patient.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasOne(Patient, { foreignKey: 'user_id', as: 'patient' });

// User <-> Doctor
Doctor.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasOne(Doctor, { foreignKey: 'user_id', as: 'doctor' });

// Appointment Associations
Appointment.belongsTo(Patient, { foreignKey: 'patient_id', as: 'patient', constraints: false });
Patient.hasMany(Appointment, { foreignKey: 'patient_id', as: 'appointments', constraints: false });

Appointment.belongsTo(Doctor, { foreignKey: 'doctor_id', as: 'doctor', constraints: false });
Doctor.hasMany(Appointment, { foreignKey: 'doctor_id', as: 'appointments', constraints: false });

// Shift Associations
Doctor.hasMany(Shift, { foreignKey: 'doctor_id', as: 'shifts', constraints: false });
Shift.belongsTo(Doctor, { foreignKey: 'doctor_id', as: 'doctor', constraints: false });

// Invoice Associations
Patient.hasMany(Invoice, { foreignKey: 'patient_id', as: 'invoices', constraints: false });
Invoice.belongsTo(Patient, { foreignKey: 'patient_id', as: 'patient', constraints: false });

// EMR Associations
Patient.hasMany(EMR, { foreignKey: 'patient_id', as: 'medical_records', constraints: false });
EMR.belongsTo(Patient, { foreignKey: 'patient_id', as: 'patient', constraints: false });

Doctor.hasMany(EMR, { foreignKey: 'doctor_id', as: 'medical_records', constraints: false });
EMR.belongsTo(Doctor, { foreignKey: 'doctor_id', as: 'doctor', constraints: false });

// Message Associations
User.hasMany(Message, { foreignKey: 'sender_id', as: 'sent_messages' });
Message.belongsTo(User, { foreignKey: 'sender_id', as: 'sender' });

User.hasMany(Message, { foreignKey: 'receiver_id', as: 'received_messages' });
Message.belongsTo(User, { foreignKey: 'receiver_id', as: 'receiver' });

module.exports = {
  User,
  Role,
  Patient,
  Doctor,
  Appointment,
  Department,
  Shift,
  Invoice,
  Inventory,
  EMR,
  Message,
};
