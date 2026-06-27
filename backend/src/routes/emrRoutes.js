const express = require('express');
const router = express.Router();
const emrController = require('../controllers/emrController');
const { auth, checkRole } = require('../middleware/auth');

router.use(auth);

router.get('/:patient_id', emrController.getPatientEMR);
router.post('/', checkRole('super_admin', 'hospital_admin', 'doctor'), emrController.createEMR);

module.exports = router;
