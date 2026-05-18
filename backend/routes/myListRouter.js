import express from "express";
import {
  addToMyList,
  getMyList,
  removeFromMyList,
} from "../controllers/myListController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const myListRouter = express.Router();

myListRouter.use(authMiddleware);
myListRouter.post("/", addToMyList);
myListRouter.get("/", getMyList);
myListRouter.delete("/:tmdbId", removeFromMyList);

export default myListRouter;
