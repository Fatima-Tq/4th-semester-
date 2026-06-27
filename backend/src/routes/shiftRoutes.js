const express = require('express');
const router = express.Router();
const shiftController = require('../controllers/shiftController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', shiftController.getAllShifts);
router.post('/', authorize('super_admin', 'hospital_admin'), shiftController.createShift);

module.exports = router;
