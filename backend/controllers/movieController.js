import asyncHandler from "../utils/asyncHandler.js";
import { fetchFromTMDB } from "../services/tmdbService.js";
import ApiError from "../utils/ApiError.js";

function sendMovieList(res, data) {
  res.status(200).json({
    status: "success",
    page: data.page,
    results: data.results.length,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    data: data.results,
  });
}

export const getTrendingMovies = asyncHandler(async (req, res) => {
  const data = await fetchFromTMDB("/trending/movie/day");
  sendMovieList(res, data);
});

export const getPopularMovies = asyncHandler(async (req, res) => {
  const data = await fetchFromTMDB("/movie/popular");
  sendMovieList(res, data);
});

export const getTopRatedMovies = asyncHandler(async (req, res) => {
  const data = await fetchFromTMDB("/movie/top_rated");
  sendMovieList(res, data);
});

export const getUpcomingMovies = asyncHandler(async (req, res) => {
  const data = await fetchFromTMDB("/movie/upcoming");
  sendMovieList(res, data);
});

export const getNowPlayingMovies = asyncHandler(async (req, res) => {
  const data = await fetchFromTMDB("/movie/now_playing");
  sendMovieList(res, data);
});

export const getMovieDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) throw new ApiError("Movie id is required.", 400);

  const data = await fetchFromTMDB(`/movie/${id}`);
  res.status(200).json({ status: "success", data });
});

export const getMovieTrailers = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) throw new ApiError("Movie id is required.", 400);
  const data = await fetchFromTMDB(`/movie/${id}/videos`);

  const trailers = data.results.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  res
    .status(200)
    .json({ status: "success", results: trailers.length, data: trailers });
});

export const getSimilarMovies = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) throw new ApiError("Movie id is required.", 400);

  const data = await fetchFromTMDB(`/movie/${id}/similar`);
  sendMovieList(res, data);
});
