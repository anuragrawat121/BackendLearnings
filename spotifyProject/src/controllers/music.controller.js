import asyncHandler from "../utils/asyncHandler.js";
import { Music } from "../models/music.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { uploadFile } from "../utils/imagekit.js";

const uploadMusic = asyncHandler(async (req, res) => {
    const musicFile = req.file;
    const { title, genre, duration } = req.body;
    if (!musicFile || !title || !genre || !duration) {
        throw new ApiError(400, "All fields are required");
    }
    const music = await uploadFile(musicFile, "music");
    const musicData = await Music.create({
        title,
        genre,
        duration,
        song: music.url,
        createdBy: req.user?._id,
    });
    return res.status(201).json(
        new ApiResponse(
            201,
            "Music uploaded successfully",
            musicData,
            true
        )
    );
});


const getMusic = asyncHandler(async (req, res) => {
    const music = await Music.find({ createdBy: req.user?._id }).populate("createdBy", "username");
    return res.status(200).json(
        new ApiResponse(
            200,
            "Music fetched successfully",
            music,
            true
        )
    );
});

export { uploadMusic, getMusic };