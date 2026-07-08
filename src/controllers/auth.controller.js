const { ApiResponse } = require("../utils/api.response");
const { HttpStatusCode, generateOtp, sendOtpEmail, verifyOtp, generateAccessToken, generateRefreshToken } = require("../utils/utils");

const sendOtp = async(req,res) => {
    try {

        const { email } = req.body;

        if(!email) {
            return ApiResponse.error(
                res,
                "email is required",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const otp = generateOtp();

        await sendOtpEmail(email, otp);

        return ApiResponse.success(
            res,
            "otp sent successfully",
            { otp },
            null,
            HttpStatusCode.OK
        );

    } catch (error) {
        return ApiResponse.error(
            res,
            "send otp failed!",
            [error?.message],
            HttpStatusCode.INTERNAL_SERVER_ERROR
        )
    }
}

const VerifyOtp = async(req,res) => {
    try {
        const { email, otp } = req.body;

        if(!email || !otp) {
            return ApiResponse.error(
                res,
                "email and otp are required",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const isValidOtp = await verifyOtp(email, otp);

        if(!isValidOtp) {
            return ApiResponse.error(
                res,
                "invalid otp",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const token = await Buffer.from(`${email}:${otp}`).toString("base64");

        return ApiResponse.success(
            res,
            "otp verified successfully",
            [{ token }],
            null,
            HttpStatusCode.OK
        );
    } catch (error) {
        return ApiResponse.error(
            res,
            "verify otp failed!",
            [error?.message],
            HttpStatusCode.INTERNAL_SERVER_ERROR
        )
    }
}


const registerUser = async(req,res) => {
    try {
        const { email, name, token } = req.body;

        if(!email || !name || !token) {
            return ApiResponse.error(
                res,
                "email, name, and token are required",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        constdecode = Buffer.from(token, "base64").toString("ascii");
        const [decodedEmail, decodedOtp] = decode.split(":");

        if(decodedEmail !== email) {
            return ApiResponse.error(
                res,
                "invalid token",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const user = await User.create({ email, name });

        return ApiResponse.success( 
            res,
            "user registered successfully",
            user,
            null,
            HttpStatusCode.CREATED
        );
    } catch (error) {
        return ApiResponse.error(
            res,
            "register user failed!",
            [error?.message],
            HttpStatusCode.INTERNAL_SERVER_ERROR
        )
    }   

}

const loginVerifyOtp = async(req,res) => {
    try {
        const { email, otp } = req.body;

        if(!email || !otp) {
            return ApiResponse.error(
                res,
                "email and otp are required",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const isValidOtp = await verifyOtp(email, otp);

        if(!isValidOtp) {
            return ApiResponse.error(
                res,
                "invalid otp",
                [],
                HttpStatusCode.BAD_REQUEST
            )
        }

        const user = await User.findOne({ email });

        if(!user) {
            return ApiResponse.error(
                res,
                "user not found",
                [],
                HttpStatusCode.NOT_FOUND
            )
        }

        const accessToken = await generateAccessToken(user);
        const refreshToken = await generateRefreshToken(user);
        

        return ApiResponse.success(
            res,
            "login successful",
            { accessToken, refreshToken },
            null,
            HttpStatusCode.OK
        );
    } catch (error) {
        return ApiResponse.error(
            res,    
            "login verify otp failed!",
            [error?.message],
            HttpStatusCode.INTERNAL_SERVER_ERROR
        )
    }

}




module.exports = {sendOtp, VerifyOtp, registerUser, loginVerifyOtp}