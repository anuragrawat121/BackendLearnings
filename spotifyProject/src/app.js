import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { userRouter } from "./routes/user.routes.js";
import globalErrorMiddleware from "./middlewares/error.middleware.js";
import { musicRouter } from "./routes/music.routes.js";
import authMiddleware from "./middlewares/auth.middleware.js";

dotenv.config({
  // config to load the environment variables
  path: "./.env",
});

const app = express();

app.use(cors());
app.use(express.json()); //middleware for json data
app.use(express.urlencoded({ extended: true })); //middleware for url encoded data
app.use(express.static("public")); //middleware for static files
app.use(cookieParser()); //middleware for cookies
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);


app.use("/api/v1/users", userRouter); //user router declared

app.use("/api/v1/music", authMiddleware, musicRouter); // //music router declared


app.use(globalErrorMiddleware);
export default app;
