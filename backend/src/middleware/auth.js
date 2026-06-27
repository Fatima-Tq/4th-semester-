const jwt = require('jsonwebtoken');
const config = require('../config');
const { User, Role } = require('../models');

/**
 * Protect Middleware — verify JWT token
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, config.jwt.secret);

      req.user = await User.findByPk(decoded.id, {
        include: [{ model: Role, as: 'role' }],
      });

      if (!req.user || !req.user.is_active) {
        res.status(401);
        throw new Error('Not authorized, user not found or inactive');
      }

      next();
    } catch (error) {
      res.status(401);
      next(new Error('Not authorized, token failed'));
    }
  }

  if (!token) {
    res.status(401);
    next(new Error('Not authorized, no token'));
  }
};

/**
 * Authorize Middleware — check user roles
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role.name)) {
      res.status(403);
      return next(new Error(`Role ${req.user.role.name} is not authorized to access this route`));
    }
    next();
  };
};

module.exports = { auth: protect, checkRole: authorize, protect, authorize };
