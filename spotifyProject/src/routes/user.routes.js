import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { login } from "../controllers/user.controller.js";


const registerUserRouter = Router();
registerUserRouter.route("/register").post(registerUser);

const loginRouter = Router();
loginRouter.route("/login").post(login);


export  {registerUserRouter, loginRouter };