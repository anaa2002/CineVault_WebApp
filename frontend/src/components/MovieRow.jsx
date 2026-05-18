import MovieCard from "./MovieCard";

function MovieRow({ title, movies, onMovieClick }) {
  return (
    <section className="movie-row">
      <h2 className="movie-row-title">{title}</h2>

      <div className="movie-row-scroll">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => onMovieClick?.(movie)}
          />
        ))}
      </div>
    </section>
  );
}

export default MovieRow;
