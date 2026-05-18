import api from "./axiosInstance";

export function getTrendingMovies() {
  return api.get("/movies/trending");
}

export function getPopularMovies() {
  return api.get("/movies/popular");
}

export function getTopRatedMovies() {
  return api.get("/movies/top-rated");
}

export function getUpcomingMovies() {
  return api.get("/movies/upcoming");
}

export function getNowPlayingMovies() {
  return api.get("/movies/now-playing");
}

export function getMovieDetails(id) {
  return api.get(`/movies/${id}/details`);
}

export function getMovieTrailers(id) {
  return api.get(`/movies/${id}/trailers`);
}

export function getSimilarMovies(id) {
  return api.get(`/movies/${id}/similar`);
}
