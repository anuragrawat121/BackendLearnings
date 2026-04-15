import { asyncHandler } from "../utils/AsyncHandler.js";
import { uploadFile } from "../utils/imageKit.service.js";
import postModel from "../models/post.models.js"; 

// CreatePost logic
const createPost = asyncHandler(async (req, res) => {
  const { postImage, caption } = req.body;
  const localFilePath = req.file?.path;
  if (!localFilePath) {
    throw new Error("Post image is required");
  }

  //upload file to imagekit
  const imageKitResponse = await uploadFile(localFilePath , req.file.originalname);
  if (!imageKitResponse) {
    throw new Error("Failed to upload image to ImageKit");
  }
  await postModel.create({
    post: imageKitResponse.url,
    caption: caption ?? "",
  });

  res.status(201).json({
    success: true,
    message: "Post created successfully",
  });
});

// Getpost logic
const getPost = asyncHandler(async (req, res) => {
  const posts = await postModel.find();
  res.status(200).json({
    success: true,
    posts,
  });
});


export { createPost , getPost };
