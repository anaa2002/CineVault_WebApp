import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import User from "../models/User.js";

export const authMiddleware = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) throw new ApiError("Unauthorized.", 401);
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const user = await User.findById(decoded.userId);
  if (!user) throw new ApiError("User with that token no longer exists.", 401);
  if (user.changedPasswordAfter(decoded.iat))
    throw new ApiError(
      "Password was changed recently. Please login again.",
      401,
    );
  req.user = user;
  next();
});
