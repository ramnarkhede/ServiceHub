const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getMe,
  registerProvider,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");


// Customer registration
router.post(
  "/register",
  register
);


// Customer/Admin/Provider login
router.post(
  "/login",
  login
);


// Current logged-in user
router.get(
  "/me",
  protect,
  getMe
);


// Provider registration
router.post(
  "/provider-register",
  registerProvider
);


module.exports = router;