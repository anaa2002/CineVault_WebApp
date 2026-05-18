import express from "express";
import {
  deleteAccount,
  getMe,
  login,
  logout,
  signup,
} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", authMiddleware, getMe);
authRouter.delete("/me", authMiddleware, deleteAccount);

export default authRouter;
