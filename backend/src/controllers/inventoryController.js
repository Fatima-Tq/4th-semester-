const { Inventory } = require('../models');

const getAllInventory = async (req, res, next) => {
  try {
    const inventory = await Inventory.findAll();
    res.json({
      status: 'success',
      data: { inventory },
    });
  } catch (error) {
    next(error);
  }
};

const createInventoryItem = async (req, res, next) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(201).json({
      status: 'success',
      data: { item },
    });
  } catch (error) {
    next(error);
  }
};

const updateStock = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;
    const item = await Inventory.findByPk(id);
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }
    item.stock = stock;
    await item.save();
    res.json({
      status: 'success',
      data: { item },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllInventory,
  createInventoryItem,
  updateStock,
};
