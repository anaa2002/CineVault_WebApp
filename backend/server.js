import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "./db/connectDB.js";
import cookieParser from "cookie-parser";
import errorMiddleware from "./middleware/errorMiddleware.js";
import authRouter from "./routes/authRouter.js";
import movieRouter from "./routes/movieRouter.js";
import searchRouter from "./routes/searchRouter.js";
import myListRouter from "./routes/myListRouter.js";
import ApiError from "./utils/ApiError.js";

const app = express();
const PORT = process.env.PORT || 5001;
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "CineVault API is running.",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/movies", movieRouter);
app.use("/api/search", searchRouter);
app.use("/api/my-list", myListRouter);
app.all(/.*/, (req, res, next) => {
  next(new ApiError(`Cannot find ${req.originalUrl} on this server.`, 404));
});

app.use(errorMiddleware);
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`server running on port: ${PORT}`);
    });
  })
  .catch((err) => console.error(err));
