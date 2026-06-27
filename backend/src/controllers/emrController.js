const { EMR, Patient, Doctor, User } = require('../models');

const getPatientEMR = async (req, res, next) => {
  try {
    const { patient_id } = req.params;
    const records = await EMR.findAll({
      where: { patient_id },
      include: [{ model: Doctor, as: 'doctor', include: [{ model: User, as: 'user', attributes: ['email'] }] }],
      order: [['visit_date', 'DESC']]
    });
    res.json({
      status: 'success',
      data: { records },
    });
  } catch (error) {
    next(error);
  }
};

const createEMR = async (req, res, next) => {
  try {
    const { patient_custom_id, symptoms, diagnosis, prescription, notes } = req.body;
    
    // Find patient UUID
    const patient = await Patient.findOne({ where: { patient_id: patient_custom_id } });
    if (!patient) {
      res.status(404);
      throw new Error('Patient not found');
    }

    // Find doctor UUID (assuming current user is a doctor or admin providing doctor_id)
    let doctor_id = req.body.doctor_id;
    if (!doctor_id && req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ where: { user_id: req.user.id } });
      if (doctor) doctor_id = doctor.id;
    }

    if (!doctor_id) {
      res.status(400);
      throw new Error('Doctor ID is required');
    }

    const record = await EMR.create({
      patient_id: patient.id,
      doctor_id,
      symptoms,
      diagnosis,
      prescription,
      notes
    });

    res.status(201).json({
      status: 'success',
      data: { record },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPatientEMR,
  createEMR,
};
