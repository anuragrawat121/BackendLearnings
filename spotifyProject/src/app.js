import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { registerUserRouter, loginRouter } from "./routes/user.routes.js";
import globalErrorMiddleware from "./middleware/error.middleware.js";

dotenv.config({
  // config to load the environment variables
  path: "../.env",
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

app.use("/api/v1/users", registerUserRouter); //registering the router


app.use("/api/v1/users", loginRouter); //registering the router


app.use(globalErrorMiddleware);
export default app;
