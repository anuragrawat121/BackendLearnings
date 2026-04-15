import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { login } from "../controllers/user.controller.js";
const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", login);

export { userRouter };