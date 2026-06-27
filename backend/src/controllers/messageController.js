const { Message, User } = require('../models');
const { Op } = require('sequelize');

const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { sender_id: req.user.id },
          { receiver_id: req.user.id }
        ]
      },
      include: [
        { model: User, as: 'sender', attributes: ['id', 'email', 'first_name', 'last_name'] },
        { model: User, as: 'receiver', attributes: ['id', 'email', 'first_name', 'last_name'] }
      ],
      order: [['createdAt', 'ASC']]
    });

    res.json({
      status: 'success',
      data: { messages },
    });
  } catch (error) {
    next(error);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const { receiver_id, content } = req.body;
    const message = await Message.create({
      sender_id: req.user.id,
      receiver_id,
      content
    });

    res.status(201).json({
      status: 'success',
      data: { message },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMessages,
  sendMessage,
};
