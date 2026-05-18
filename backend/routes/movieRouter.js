import express from "express";
import {
  getMovieDetails,
  getMovieTrailers,
  getNowPlayingMovies,
  getPopularMovies,
  getSimilarMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
} from "../controllers/movieController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const movieRouter = express.Router();

movieRouter.use(authMiddleware);
movieRouter.get("/trending", getTrendingMovies);
movieRouter.get("/popular", getPopularMovies);
movieRouter.get("/top-rated", getTopRatedMovies);
movieRouter.get("/upcoming", getUpcomingMovies);
movieRouter.get("/now-playing", getNowPlayingMovies);

movieRouter.get("/:id/details", getMovieDetails);
movieRouter.get("/:id/trailers", getMovieTrailers);
movieRouter.get("/:id/similar", getSimilarMovies);

export default movieRouter;
