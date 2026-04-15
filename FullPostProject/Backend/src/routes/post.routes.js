import { Router } from "express";
import multer from "multer";
import { createPost, getPost } from "../controllers/post.controllers.js";

const postRouter = Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage: storage }).single("postImage");

// getPost router
postRouter.route("/").get(getPost);

// createPost router
postRouter.route("/createPost").post(upload, createPost);


export default postRouter;
