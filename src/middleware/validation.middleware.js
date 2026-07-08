const { validationResult } = require("express-validator");
const { ApiResponse } = require("../utils/api.response");
const { HttpStatusCode } = require("../utils/utils");

const expressValidation = async(req,res,next)=> {
    const errors = validationResult(req);

    if(!errors.isEmpty()) {

        const formattedErrors = errors?.array()?.map((error)=> {
            return {
                path: error?.path,
                error: error?.msg
            }
        }) 

        return ApiResponse.error(
            res,
            "validation error",
            formattedErrors,
            HttpStatusCode.BAD_REQUEST
        )

    }

    next()
} 

module.exports={expressValidation}