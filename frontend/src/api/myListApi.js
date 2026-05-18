import api from "./axiosInstance";

export function getMyList() {
  return api.get("/my-list");
}

export function addToMyList(movieData) {
  return api.post("/my-list", movieData);
}

export function removeFromMyList(tmdbId, mediaType = "movie") {
  return api.delete(`/my-list/${tmdbId}`, {
    paramas: { mediaType },
  });
}
