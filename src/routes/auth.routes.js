const express = require("express");
const { sendOtp, VerifyOtp, registerUser, loginVerifyOtp } = require("../controllers/auth.controller");
const { sendOtpValidation, verifyOtpValidation, registerValidation } = require("../validatoions/auth.validation");
const { expressValidation } = require("../middleware/validation.middleware");
const AuthRouter = express.Router();

/**
 * @swagger
 * /auth/send-otp:
 *   post:
 *     summary: send otp based on email
 *     description: send otp based on email
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: ashraf@gmail.com
 *     responses:
 *       200:
 *         description: otp sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: otp sent successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     otp:
 *                       type: string
 *                       example: '1234'
 */
AuthRouter.post("/send-otp",sendOtpValidation,expressValidation,sendOtp);

/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     summary: verify otp
 *     description: verify otp
 *     tags:
 *       - Auth
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: 
 *               - email
 *               - otp
 *             properties:
 *               email: 
 *                 type: string
 *                 example: ashraf@gmail.com
 *               otp: 
 *                 type: string
 *                 example: 1234
 *     responses:
 *       200:
 *         description: otp verifed sucessfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: 
 *                   type: boolean
 *                   example: true
 *                 message: 
 *                   type: string
 *                   example: otp verified sucessfully
 *                 data:
 *                   type: array
 *                   items: 
 *                     type: object
 *                     properties:
 *                       token:
 *                         type: string
 * 
 *                   
 * 
 * 
 */
AuthRouter.post("/verify-otp",verifyOtpValidation,expressValidation,VerifyOtp);


/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: registration user
 *     description: registeation user
 *     tags: 
 *       - Auth
 *     requestBody:
 *       content: 
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - token
 *             properties:
 *               name:
 *                 type: string
 *                 example: ashraf
 *               email:
 *                 type: string
 *                 example: ashraf@gmail.com
 *               token:
 *                 type: string
 *                 example: ueuencicjcmckdkdmdkd==
 *     responses:
 *       201:
 *         description: user register sucessfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: user registered successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string  
 *                       example: 64a7e5f8c9b1a2b3c4d5e6f7
 *                     name:
 *                       type: string
 *                       example: ashraf
 *                     email:
 *                       type: string
 *                       example: ashraf@gmail.com
 */
AuthRouter.post("/register",registerValidation,expressValidation,registerUser);


/**
 * @swagger
 * /auth/login-send-otp:
 *   post:
 *     summary: login send otp
 *     description: send otp for login
 *     tags: 
 *       - Auth
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: ashraf@gmail.com
 *               otp: 
 *                 type: string
 *                 example: 1234
 *     responses:
 *       200: 
 *         description: otp send sucessfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: otp send successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       accessToken:
 *                         type: string
 *                         example: jfjfjf8rjfj48fdnmnd
 *                       refreshToken:
 *                         type: string
 *                         example: jdjd8wjwj3u33i333j33heh
 *                     
 *                
 * 
 */
AuthRouter.post("/login-send-otp",sendOtpValidation,expressValidation,sendOtp);

AuthRouter.post("/login-verify-otp",verifyOtpValidation,expressValidation,loginVerifyOtp);

module.exports = AuthRouter ;