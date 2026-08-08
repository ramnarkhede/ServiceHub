const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("../utils/generateToken");

// Register
exports.register = async (req, res, next) => {
  try {

    const { name, email, password, phone } = req.body;

    const exists = await User.findOne({ email });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });


    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.avatar,
    };

    res.status(201).json({
      success: true,
      token: jwt(user._id),
      user: userResponse,
    });

  } catch (error) {
    next(error);
  }
};

// Login
exports.login = async (req, res, next) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    
    if (!user) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

    }
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked",
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });

    }
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.avatar,
    };
    res.json({
      success: true,
      token: jwt(user._id),
      user: userResponse,
    });

  } catch (error) {
    next(error);
  }
};

// Current User
exports.getMe = async (req, res) => {

  res.json({
    success: true,
    user: req.user,
  });

};

// Provider Registration
exports.registerProvider = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password,
            phone
        } = req.body;

        const exists = await User.findOne({
            email
        });

        if (exists) {

            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });

        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = await User.create({

            name,

            email,

            password: hashedPassword,

            phone,

            role: "provider"

        });

        res.status(201).json({

            success: true,

            token: jwt(user._id),

            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                avatar: user.avatar
            }

        });

    } catch (error) {

        next(error);

    }

};