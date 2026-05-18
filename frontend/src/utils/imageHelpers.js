export function getPosterUrl(path, size = "w500") {
  if (!path) return "/placeholder-poster.png";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function getBackdropUrl(path, size = "original") {
  if (!path) return "/placeholder-backdrop.png";

  return `https://image.tmdb.org/t/p/${size}${path}`;
}
