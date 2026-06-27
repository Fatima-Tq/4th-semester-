const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/', inventoryController.getAllInventory);
router.post('/', authorize('super_admin', 'hospital_admin'), inventoryController.createInventoryItem);
router.patch('/:id/stock', authorize('super_admin', 'hospital_admin', 'pharmacist'), inventoryController.updateStock);

module.exports = router;
