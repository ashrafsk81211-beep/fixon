const crypto = require("crypto");
const HttpStatusCode = require("http-status-codes");
const transporter = require("../config/email.config");
const Otp = require("../models/otp.model");

const generateOtp = () => {
    return crypto.randomInt(0, 10000).toString().padStart(4, "0");
};

const sendOtpEmail = async (email, otp) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Verification Code",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
                <h2 style="color: #111827;">Email Verification</h2>
                <p>Hello,</p>
                <p>Your OTP verification code is:</p>
                <div style="font-size: 32px; font-weight: bold; letter-spacing: 4px; background: #f3f4f6; padding: 16px; border-radius: 6px; display: inline-block;">
                    ${otp}
                </div>
                <p style="margin-top: 16px;">This code is valid for 5 minutes.</p>
            </div>
        `,
    };

    return transporter.sendMail(mailOptions);
};

const verifyOtp = async (email, otp) => {
    // Implement your OTP verification logic here
    const OTP = await Otp.findOne({email}).sort({expireAt: -1}); // Get the latest OTP for the email

    if (!OTP) {
        return false; // No OTP found for the email
    }

    if (OTP.otp !== otp) {
        return false; // OTP does not match
    }

    if (OTP.expireAt < new Date()) {
        return false; // OTP has expired
    }

    return true; // Placeholder implementation
}

const generateAccessToken = (user) => {
    const payload = {
        id: user._id,
        email: user.email,
        role: user.role
    };
    const options = {
        expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN
    };
    const secret = process.env.JWT_ACCESS_TOKEN_SECRET;
    return jwt.sign(payload, secret, options);
}

const generateRefreshToken = (user) => {
    const payload = {
        id: user._id,
        email: user.email,
        role: user.role
    };
    const options = {
        expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN
    };
    const secret = process.env.JWT_REFRESH_TOKEN_SECRET;
    return jwt.sign(payload, secret, options);
}

module.exports = { HttpStatusCode, generateOtp, sendOtpEmail, verifyOtp, generateAccessToken, generateRefreshToken   };