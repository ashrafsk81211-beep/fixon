const { body } = require("express-validator");

const sendOtpValidation = [
    body("email")
    .notEmpty()
    .withMessage("email is reqired")
    .isEmail()
    .withMessage(" Invalid Email")
]

const verifyOtpValidation = [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("Invalid Email"),

    body("otp")
    .trim()
    .notEmpty()
    .withMessage("otp is required")
    
]


const registerValidation = [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("Invalid Email"),
    body("name")
    .trim()
    .notEmpty()
    .withMessage("name is required"),
    body("token")
    .trim()
    .notEmpty()
    .withMessage("token is required")
]


module.exports = {sendOtpValidation,verifyOtpValidation,registerValidation}