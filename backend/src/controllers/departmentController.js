const { Department } = require('../models');

const getAllDepartments = async (req, res, next) => {
  try {
    const departments = await Department.findAll();
    res.json({
      status: 'success',
      data: { departments },
    });
  } catch (error) {
    next(error);
  }
};

const createDepartment = async (req, res, next) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json({
      status: 'success',
      data: { department },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDepartments,
  createDepartment,
};
