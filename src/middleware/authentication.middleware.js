const jwt = require("jsonwebtoken");
const { HttpStatusCode } = require("../utils/utils");
const { ApiResponse } = require("../utils/api.response");

const Authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;   

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return ApiResponse.error(
            res,
            "Unauthorized access. No token provided.",
            [],
            HttpStatusCode.UNAUTHORIZED
        )
    }

    const token = authHeader.split(" ")[1];

    try {
         const decoded = jwt.verify(token,process.env.jwt_access_token_secret);
         req.user = decoded;
         next();
    } catch (error) {
        return ApiResponse.error(
            res,
            "Unauthorized access. Invalid token.",
            [error?.message],
            HttpStatusCode.UNAUTHORIZED
        )
    }
};


module.exports = Authenticate;