const express = require("express");
const Authenticate = require("../middleware/authentication.middleware");
const UserRouter = express.Router();

/**
 * @swagger
 * /user/profile:
 *   get:
 *    summary: get user profile
 *    description: get user profile
 *    tags:
 *      - User
 *    security:
 *      - bearerAuth: []
 *    responses:
 *      200:
 *        description: user profile fetched successfully
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                success: 
 *                  type: boolean
 *                  example: true
 *                message:
 *                  type: string
 *                  example: User profile retrieved successfully
 *                data:
 *                  type: object
 *                  properties:
 *                   _id:
 *                     type: string
 *                     example: 507f1f77bcf86cd799439011
 *                   name:
 *                     type: string
 *                     example: Ashraf
 *                   email:
 *                     type: string
 *                     example: ashraf@gmail.com
 */
UserRouter.get("/profile",Authenticate,getProfile);


module.exports = UserRouter ;