const { User, Role } = require('../models');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwtUtils');
const config = require('../config');

/**
 * Login Controller
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide email and password');
    }

    // Find user with role
    const user = await User.findOne({
      where: { email },
      include: [{ model: Role, as: 'role' }],
    });

    console.log(`[LOGIN ATTEMPT] Email: ${email}`);
    if (user) {
      console.log(`[DEBUG] User found. Hashed password in DB: ${user.password_hash}`);
      const isMatch = await user.comparePassword(password);
      console.log(`[DEBUG] Password provided: ${password}`);
      console.log(`[DEBUG] Password match result: ${isMatch}`);
      
      if (!isMatch) {
        res.status(401);
        throw new Error('Invalid email or password');
      }
    } else {
      console.log(`[LOGIN FAILED] User not found: ${email}`);
      res.status(401);
      throw new Error('Invalid email or password');
    }

    if (!user.is_active) {
      res.status(403);
      throw new Error('Account is deactivated');
    }

    // Update last login
    user.last_login = new Date();
    await user.save();

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
      status: 'success',
      data: {
        user: {
          id: user.id,
          email: user.email,
          role: user.role.name,
          displayName: user.role.display_name,
        },
        tokens: {
          accessToken,
          refreshToken,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get Me Controller
 */
const getMe = async (req, res, next) => {
  try {
    // req.user will be populated by auth middleware later
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password_hash'] },
    });

    res.json({
      status: 'success',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  getMe,
};
