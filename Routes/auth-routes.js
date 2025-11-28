const authController = require("../controllers/auth-controller");
const { body } = require('express-validator');
const express = require("express");
const router = express.Router();

router.post(
  "/signup",
  body("username")
    .isString()
    .withMessage("username must be a string.")
    .notEmpty()
    .withMessage("username must not be empty."),
  body("password")
    .notEmpty()
    .withMessage("Password must not be empty.")
    .isLength({ min: 8 }) // Minimum length of 8 characters
    .withMessage("Password must be at least 8 characters long.")
    .matches(/[0-9]/) // Must contain at least one number
    .withMessage("Password must contain at least one number.")
    .matches(/[!@#$%^&*]/) // Must contain at least one special character
    .withMessage("Password must contain at least one special character.")
    .matches(/[a-z]/) // Must contain at least one lowercase letter
    .withMessage("Password must contain at least one lowercase letter.")
    .matches(/[A-Z]/) // Must contain at least one uppercase letter
    .withMessage("Password must contain at least one uppercase letter."),
  body("phone_number")
    .isString()
    .withMessage("Phone number must be a string")
    .trim()
    .isLength({ min: 10, max: 15 })
    .withMessage("Phone number must be between 10 to 15 characters long")
    .notEmpty()
    .withMessage("Phone Number must not be empty."),
  body("profile")
    .isString()
    .withMessage("profile must be a string")
    .notEmpty()
    .withMessage("Profile Must not be empty."),
  authController.signup
);

router.post(
  "/confirmSignup",
  body("username")
    .isString()
    .withMessage("username must be a string.")
    .notEmpty()
    .withMessage("username must not be empty."),
  body("emailOTP")
    .isInt()
    .withMessage("emailOTP must be a string")
    .notEmpty()
    .withMessage("emailOTP Must not be empty."),
  authController.confirmSignup
);

router.post(
  "/resendConfirmationCode",
  body("username")
    .isString()
    .withMessage("username must be a string.")
    .notEmpty()
    .withMessage("username must not be empty."),
  authController.resendConfirmationCode
);

router.post(
  "/signin",
  body("username")
    .isString()
    .withMessage("username must be a string.")
    .notEmpty()
    .withMessage("username must not be empty."),
  body("password")
    .notEmpty()
    .withMessage("Password must not be empty.")
    .isLength({ min: 8 }) // Minimum length of 8 characters
    .withMessage("Password must be at least 8 characters long.")
    .matches(/[0-9]/) // Must contain at least one number
    .withMessage("Password must contain at least one number.")
    .matches(/[!@#$%^&*]/) // Must contain at least one special character
    .withMessage("Password must contain at least one special character.")
    .matches(/[a-z]/) // Must contain at least one lowercase letter
    .withMessage("Password must contain at least one lowercase letter.")
    .matches(/[A-Z]/) // Must contain at least one uppercase letter
    .withMessage("Password must contain at least one uppercase letter."),
  authController.signin
);

module.exports = router;
