const Joi = require("joi");

const sendOtpValidationSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        
});


module.exports = { sendOtpValidationSchema };