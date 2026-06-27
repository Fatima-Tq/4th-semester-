const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', doctorController.getAllDoctors);
router.post('/', authorize('super_admin', 'hospital_admin'), doctorController.createDoctor);

module.exports = router;
