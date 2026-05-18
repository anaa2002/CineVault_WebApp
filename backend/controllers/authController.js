import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import User from "../models/User.js";
import MyListItem from "../models/MyListItem.js";
import jwt from "jsonwebtoken";

function signJWT(userId) {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return token;
}

function generateCookieAndSignToken(user, statusCode, res) {
  const token = signJWT(user._id);
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // send cookie only if the request is coming from the same site(frontend which other requests came from)
    maxAge: 90 * 24 * 60 * 60 * 1000,
  };
  res.cookie("token", token, cookieOptions);
  user.password = undefined;
  res.status(statusCode).json({ status: "success", data: { user } });
}

export const signup = asyncHandler(async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  if (!username?.trim() || !email?.trim() || !password || !confirmPassword)
    throw new ApiError("All fields are required.", 400);
  if (await User.findOne({ email }))
    throw new ApiError("User already exists.", 400);
  const user = await User.create({
    username,
    email,
    password,
    confirmPassword,
  });
  generateCookieAndSignToken(user, 201, res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email?.trim() || !password)
    throw new ApiError("All fields are required.", 400);

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePasswords(password)))
    throw new ApiError("Wrong credentials.", 400);

  generateCookieAndSignToken(user, 200, res);
});

export const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(200).json({
    status: "success",
    message: "Logged out successfully.",
  });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = req.user;
  if (!user) throw new ApiError("Unauthorized.", 401);
  res.status(200).json({ status: "success", data: { user } });
});

export const deleteAccount = asyncHandler(async (req, res) => {
  const user = req.user;
  if (!user) throw new ApiError("Unauthorized.", 401);
  await MyListItem.deleteMany({ user: user._id });
  await User.findByIdAndDelete(user._id);
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res
    .status(200)
    .json({ status: "success", message: "Account deleted successfully." });
});
