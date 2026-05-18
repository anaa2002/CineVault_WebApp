import api from "./axiosInstance";

export function searchMovies(query, page = 1) {
  return api.get("/search/movie", { params: { query, page } });
}

export function searchTVShows(query, page = 1) {
  return api.get("/search/tv", { params: { query, page } });
}

export function searchPeople(query, page = 1) {
  return api.get("/search/person", { params: { query, page } });
}
