const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All patient routes require authentication

router.get('/', authorize('super_admin', 'hospital_admin', 'doctor', 'nurse', 'receptionist'), patientController.getAllPatients);
router.post('/', authorize('super_admin', 'hospital_admin', 'receptionist', 'doctor'), patientController.createPatient);

module.exports = router;
