import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { fetchFromTMDB } from "../services/tmdbService.js";

function getCleanSearchQuery(req) {
  const query = req.query.query?.trim();
  if (!query) throw new ApiError("Search query is required.", 400);
  return query;
}

function sendSearchResults(res, data) {
  res.status(200).json({
    status: "success",
    page: data.page,
    results: data.results.length,
    totalPages: data.total_pages,
    totalResults: data.total_results,
    data: data.results,
  });
}

export const searchMovies = asyncHandler(async (req, res) => {
  const query = getCleanSearchQuery(req);
  const page = req.query.page || 1;
  const data = await fetchFromTMDB("/search/movie", {
    query,
    page,
    include_adult: false,
    language: "en-US",
  });

  sendSearchResults(res, data);
});

export const searchTVShows = asyncHandler(async (req, res) => {
  const query = getCleanSearchQuery(req);
  const page = req.query.page || 1;

  const data = await fetchFromTMDB("/search/tv", {
    query,
    page,
    include_adult: false,
    language: "en-US",
  });

  sendSearchResults(res, data);
});

export const searchPeople = asyncHandler(async (req, res) => {
  const query = getCleanSearchQuery(req);
  const page = req.query.page || 1;

  const data = await fetchFromTMDB("/search/person", {
    query,
    page,
    include_adult: false,
    language: "en-US",
  });

  sendSearchResults(res, data);
});
