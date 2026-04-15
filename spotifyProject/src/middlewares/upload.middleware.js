import multer from "multer";
import ApiError from "../utils/ApiError.js";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024 * 5,
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("audio/")) {
            cb(null, true);
        } else {
            cb(new ApiError(400, "Invalid file type"), false);
        }
    },
});

export { upload };