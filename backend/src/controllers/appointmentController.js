const { Appointment, Patient, Doctor, User } = require('../models');

/**
 * Get all appointments
 */
const getAllAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Patient, as: 'patient' },
        { model: Doctor, as: 'doctor', include: [{ model: User, as: 'user', attributes: ['email'] }] }
      ]
    });

    res.json({
      status: 'success',
      data: { appointments },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create appointment
 */
const createAppointment = async (req, res, next) => {
  try {
    const { patient_id, appointment_date, time_slot, type, reason, doctor_id } = req.body;

    // 1. Find the patient record by their custom ID (e.g. fatima16)
    const patient = await Patient.findOne({ where: { patient_id: patient_id } });
    if (!patient) {
      res.status(404);
      throw new Error('Patient not found with ID: ' + patient_id);
    }

    // 2. Create the appointment
    const appointment = await Appointment.create({
      patient_id: patient.id, // Store internal UUID
      doctor_id: doctor_id,    // Store doctor UUID
      appointment_date,
      time_slot,
      type: 'In-Person',       // Default type
      reason: reason || 'Routine Checkup',
      status: 'Scheduled'
    });

    res.status(201).json({
      status: 'success',
      data: { appointment },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAppointments,
  createAppointment,
};
