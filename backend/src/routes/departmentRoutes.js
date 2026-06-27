const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', departmentController.getAllDepartments);
router.post('/', authorize('super_admin', 'hospital_admin'), departmentController.createDepartment);

module.exports = router;
