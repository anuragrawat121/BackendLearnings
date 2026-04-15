import ImageKit from '@imagekit/nodejs';
import ApiResponse from "../utils/ApiResponse.js";
import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
});


const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,

});

const uploadFile = async (file) => {
    try {
        if (!file) return null;
        const ImageKitResponse = await imagekit.files.upload({
            file: file.buffer.toString("base64"),
            fileName: file.originalname,
            folder: "music",
        })
        return ImageKitResponse;
    } catch (error) {
        throw new Error("Error uploading to ImageKit: " + error.message);
    }
}

export { uploadFile };