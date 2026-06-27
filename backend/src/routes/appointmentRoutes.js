const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', authorize('super_admin', 'hospital_admin', 'doctor', 'nurse'), appointmentController.getAllAppointments);
router.post('/', authorize('super_admin', 'hospital_admin', 'doctor', 'receptionist'), appointmentController.createAppointment);

module.exports = router;
