const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', invoiceController.getAllInvoices);
router.post('/', authorize('super_admin', 'hospital_admin'), invoiceController.createInvoice);

module.exports = router;
