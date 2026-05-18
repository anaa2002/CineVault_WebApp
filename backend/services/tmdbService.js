import axios from "axios";
import ApiError from "../utils/ApiError.js";

function createTMDBClient() {
  const baseURL = process.env.TMDB_BASE_URL;
  const accessToken = process.env.TMDB_ACCESS_TOKEN;

  if (!baseURL) {
    throw new ApiError("TMDB_BASE_URL is missing from .env", 500);
  }

  if (!accessToken) {
    throw new ApiError("TMDB_ACCESS_TOKEN is missing from .env", 500);
  }

  return axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      accept: "application/json",
    },
  });
}

export async function fetchFromTMDB(endpoint, params = {}) {
  try {
    const tmdbApi = createTMDBClient();

    const response = await tmdbApi.get(endpoint, {
      params,
    });

    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.status_message ||
      error.message ||
      "Failed to fetch data from TMDB.";

    throw new ApiError(message, error.response?.status || 500);
  }
}
