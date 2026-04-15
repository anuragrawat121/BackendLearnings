const express = require("express");
const multer = require("multer");
const postModel = require("./models/post.model");
const { uploadImage, deleteImage } = require("./services/storage.service");
const app = express();

app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    const image = await uploadImage(req.file.buffer);
    const post = await postModel.create({
      image: image.url,
      fileId: image.fileId,
      caption: req.body.caption,
    });
    return res.status(201).json({ post });
  } catch (error) {
    console.error("Delete API Error:", error);
    return res
      .status(400)
      .json({ error: error.message || "Internal server error" });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await postModel.find();
    return res.status(200).json({ success: true, data: posts });
  } catch (error) {
    console.error("Delete API Error:", error);
    return res
      .status(400)
      .json({ error: error.message || "Internal server error" });
  }
});

app.delete("/delete-post/:id", async (req, res) => {
  try {
    const cleanId = req.params.id.trim();
    const post = await postModel.findByIdAndDelete(cleanId);
    if (!post) {
      return res.status(404).json({ error: "Post not found!" });
    }
    if (post.fileId) {
      await deleteImage(post.fileId);
    }
    return res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.error("Delete API Error:", error);
    return res
      .status(400)
      .json({ error: error.message || "Internal server error" });
  }
});

module.exports = app;
