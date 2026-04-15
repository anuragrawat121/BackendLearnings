import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});

const app = express(); //creating server

app.use(
  cors({
    origin: process.env.CORS_ORIGIN, //using cors middleware
    credentials: true,
  }),
);
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

// Routes import
import postRouter from "./routes/post.routes.js";

// Routes declaration
app.use("/api/v1/posts", postRouter); //prefix of api

app.use("/api/v1/posts", postRouter);

// example url ---> https:localhost:3000/api/v1/createPost

export { app };
