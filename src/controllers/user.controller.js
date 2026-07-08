const getProfile = async (req, res) => {        
    try {   
        const userId = req.user.id;
        const user = await User.findById(userId).select("-__v -createdAt -updatedAt");

        if (!user) {
            return ApiResponse.error(
                res,
                "User not found",
                [],
                HttpStatusCode.NOT_FOUND
            );
        }

        return ApiResponse.success(
            res,
            "User profile retrieved successfully",
            user,
            null,
            HttpStatusCode.OK
        );
    } catch (error) {       
        return ApiResponse.error(
            res,
            "Failed to retrieve user profile",
            [error?.message],
            HttpStatusCode.INTERNAL_SERVER_ERROR
        );
    }

};  

module.exports = { getProfile };
