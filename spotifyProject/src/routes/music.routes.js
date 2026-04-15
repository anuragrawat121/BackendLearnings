import { Router } from "express";
import { uploadMusic, getMusic } from "../controllers/music.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import { isArtist } from "../middlewares/isArtist.middleware.js";

const musicRouter = Router();

musicRouter.post("/upload-music", upload.single("song"), isArtist, uploadMusic);
musicRouter.get("/get-music", getMusic);

export { musicRouter };