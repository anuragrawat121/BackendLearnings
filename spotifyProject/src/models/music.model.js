import mongoose, { Schema } from "mongoose";

const musicSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    song: {
        type: String,
        required: true,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    views: {
        type: Number,
        default: 0,
    },
    likes: {
        type: Number,
        default: 0,
    },
    duration: {
        type: Number,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
})

export const Music = mongoose.model("Music", musicSchema);