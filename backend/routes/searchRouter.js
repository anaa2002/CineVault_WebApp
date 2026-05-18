import express from "express";
import {
  searchMovies,
  searchPeople,
  searchTVShows,
} from "../controllers/searchController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const searchRouter = express.Router();

searchRouter.use(authMiddleware);

searchRouter.get("/movie", searchMovies);
searchRouter.get("/tv", searchTVShows);
searchRouter.get("/person", searchPeople);

export default searchRouter;
