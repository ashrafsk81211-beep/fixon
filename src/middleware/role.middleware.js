const roleMiddleware = (...roles) => {
    return (req,res,next) => {
        if(!roles.includes(req.user.role)) {
            return ApiResponse.error(
                res,
                "Forbidden access. You do not have permission to access this resource.",
                [],
                HttpStatusCode.FORBIDDEN
            )
        }
        next();
    }
}

module.exports = roleMiddleware;