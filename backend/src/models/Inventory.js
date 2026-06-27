const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inventory = sequelize.define('Inventory', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  min_level: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
  },
  unit: {
    type: DataTypes.STRING,
    defaultValue: 'Units',
  },
  status: {
    type: DataTypes.VIRTUAL,
    get() {
      if (this.stock <= 0) return 'Out of Stock';
      if (this.stock <= this.min_level) return 'Low Stock';
      return 'In Stock';
    }
  }
}, {
  tableName: 'inventory',
});

module.exports = Inventory;
