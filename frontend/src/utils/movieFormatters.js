export function formatMovieForMyList(movie, mediaType = "movie") {
  return {
    tmdbId: movie.id || movie.tmdbId,
    mediaType,
    title: movie.title || movie.name,
    posterPath: movie.poster_path || movie.posterPath,
    backdropPath: movie.backdrop_path || movie.backdropPath,
    overview: movie.overview,
    releaseDate:
      movie.release_date || movie.first_air_date || movie.releaseDate,
    voteAverage: movie.vote_average || movie.voteAverage,
  };
}
