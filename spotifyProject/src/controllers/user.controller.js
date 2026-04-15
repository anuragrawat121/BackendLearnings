import asyncHandler from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import authMiddleware from "../middleware/auth.middleware.js";

const registerUser = asyncHandler(async (req, res) => {
  // 1️⃣ Check fields
  const { username, email, password, confirmPassword, role } = req.body;

  if (!username || !email || !password || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }

  // 2️⃣ Check if user exists
  const isUserExist = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    throw new ApiError(400, "User already exists");
  }

  // 3️⃣ Check passwords match
  if (password !== confirmPassword) {
    throw new ApiError(400, "Passwords do not match");
  }

  // 4️⃣ Hash password 🔐
  const hashedPassword = await bcrypt.hash(password, 10);

  // 5️⃣ Create user
  const user = await User.create({
    username: username.toLowerCase(),
    email: email.toLowerCase(),
    password: hashedPassword,
    role: role || "user",
  });

  // 6️⃣ Generate token
  const token = jwt.sign(
    {
      _id: user._id,
      email: user.email,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // 7️⃣ Send response ✅
  res.status(201)
    .cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    })
    .json(
      new ApiResponse(
        201,
        "User registered successfully",
        {
          token,
          user: {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
          },
        },
        true
      )
    );
});


const login = asyncHandler(async (req, res) => {
  const { usernameOrEmail, password } = req.body;
  if (!usernameOrEmail || !password) {
    throw new ApiError(400, "All fields are required");
  }
  const user = await User.findOne({
    $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
  });
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid password");
  }
  const token = jwt.sign(
    {
      _id: user._id,
      email: user.email,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.status(200)
    .cookie("token", token, {
    })
    .json(
      new ApiResponse(
        200,
        "User logged in successfully",
        {
          token,
          user: {
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
          },
        },
        true
      )
    );
});

export { registerUser, login };  