import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import MyListItem from "../models/MyListItem.js";

export const addToMyList = asyncHandler(async (req, res) => {
  const {
    tmdbId,
    mediaType = "movie",
    title,
    posterPath,
    backdropPath,
    overview,
    releaseDate,
    voteAverage,
  } = req.body;

  if (!tmdbId || !title)
    throw new ApiError("tmdbId and title are required.", 400);

  const existingItem = await MyListItem.findOne({
    user: req.user._id,
    tmdbId,
    mediaType,
  });

  if (existingItem)
    throw new ApiError("This item is already in your list.", 400);

  const item = await MyListItem.create({
    user: req.user._id,
    tmdbId,
    mediaType,
    title,
    posterPath,
    backdropPath,
    overview,
    releaseDate,
    voteAverage,
  });

  res.status(201).json({
    status: "success",
    data: { item },
  });
});

export const getMyList = asyncHandler(async (req, res) => {
  const items = await MyListItem.find({ user: req.user._id }).sort(
    "-createdAt",
  );

  res
    .status(200)
    .json({ status: "success", results: items.length, data: { items } });
});

export const removeFromMyList = asyncHandler(async (req, res) => {
  const { tmdbId } = req.params;
  const numericTmdbId = Number(tmdbId);

  if (!Number.isFinite(numericTmdbId)) {
    throw new ApiError("Invalid TMDB id.", 400);
  }
  const mediaType = req.query.mediaType || "movie";

  const item = await MyListItem.findOneAndDelete({
    user: req.user._id,
    tmdbId: Number(tmdbId),
    mediaType,
  });

  if (!item) throw new ApiError("Item not found in your list.", 404);

  res
    .status(200)
    .json({ status: "success", message: "Item removed from your list." });
});
