const { Patient, User, Role } = require('../models');
const { v4: uuidv4 } = require('uuid');

/**
 * Get all patients with pagination and search
 */
const getAllPatients = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;

    const { count, rows } = await Patient.findAndCountAll({
      include: [{
        model: User,
        as: 'user',
        attributes: ['email'],
        // include user profile if we had that model
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        patients: rows,
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new patient
 */
const createPatient = async (req, res, next) => {
  try {
    const { email, password, blood_group, date_of_birth, gender } = req.body;

    // 1. Find role for patient
    const patientRole = await Role.findOne({ where: { name: 'patient' } });

    // 2. Create User account
    const user = await User.create({
      email,
      password_hash: password || 'Patient@123', // default password if not provided
      role_id: patientRole.id,
    });

    // 3. Create Patient profile
    const generatedId = `MC-PAT-${Math.floor(10000 + Math.random() * 90000)}`;
    const patient = await Patient.create({
      patient_id: req.body.custom_id || generatedId,
      user_id: user.id,
      blood_group,
      date_of_birth,
      gender,
    });

    res.status(201).json({
      status: 'success',
      data: { patient },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPatients,
  createPatient,
};
