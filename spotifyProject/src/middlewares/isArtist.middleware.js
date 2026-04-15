//checking if the user is artist or not

import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

const isArtist = asyncHandler(async (req, res, next) => {
    try {
        if (req.user.role !== "artist") {
            throw new ApiError(401, "Unauthorized");
        }
        next();
    } catch (err) {
        next(err);
    }
})

export { isArtist };