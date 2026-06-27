const { Shift, Doctor, User } = require('../models');

const getAllShifts = async (req, res, next) => {
  try {
    const shifts = await Shift.findAll({
      include: [{ model: Doctor, as: 'doctor', include: [{ model: User, as: 'user', attributes: ['email'] }] }]
    });
    res.json({
      status: 'success',
      data: { shifts },
    });
  } catch (error) {
    next(error);
  }
};

const createShift = async (req, res, next) => {
  try {
    const shift = await Shift.create(req.body);
    res.status(201).json({
      status: 'success',
      data: { shift },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllShifts,
  createShift,
};
