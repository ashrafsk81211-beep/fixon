const { HttpStatusCode } = require("./utils")

class ApiResponse {

    static success(
        res,
        message,
        data = null,
        meta = null,
        httpStatusCode = HttpStatusCode.OK
    ) {
        const response = {
            success: true,
            message,
            data
        }

        if (meta !== null) {
            response.meta = meta
        }

        if (res && typeof res.status === "function" && typeof res.json === "function") {
            return res.status(httpStatusCode).json(response)
        }

        return response
    }

    static error(
        res,
        message,
        errors = [],
        httpStatusCode = HttpStatusCode.INTERNAL_SERVER_ERROR
    ) {
        const payload = {
            success: false,
            message,
            errors
        }

        if (res && typeof res.status === "function" && typeof res.json === "function") {
            return res.status(httpStatusCode).json(payload)
        }

        console.error(payload)
        return payload
    }
}

module.exports = { ApiResponse }