const { ApiResponse } = require("../utils/api.response");

const  joiValidationMiddleware = (schema,source= "body") =>  {
    return (req,res,next) => {

        const {error} = schema.validate(req[source],{abortEarly:false});

        if(error) {
            const formatedErrors = error.details.map((err)=> {
                return {
                    path: err.path.join("."),
                    error: err.message.replace(/"/g,"")
                }
            })
            return ApiResponse.error(
                res,
                "validation error",
                formatedErrors,
                HttpStatusCode.BAD_REQUEST
            )
        }
        next();
    }
}

module.exports = joiValidationMiddleware;