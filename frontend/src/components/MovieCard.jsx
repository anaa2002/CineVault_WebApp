import { getPosterUrl } from "../utils/imageHelpers";
import { useSavedList } from "../context/SavedListContext";

function MovieCard({ movie, showAddButton = true, onClick }) {
  const { isMovieSaved, saveMovie } = useSavedList();

  const title = movie.title || movie.name;
  const posterPath = movie.poster_path || movie.posterPath;

  const year =
    movie.release_date?.slice(0, 4) ||
    movie.first_air_date?.slice(0, 4) ||
    movie.releaseDate?.slice(0, 4) ||
    "Unknown";

  const tmdbId = movie.id || movie.tmdbId;

  const movieForSavedCheck = {
    ...movie,
    id: tmdbId,
  };

  const isSaved = isMovieSaved(movieForSavedCheck);

  async function handleAddToList(e) {
    e.stopPropagation();
    try {
      await saveMovie(movieForSavedCheck);
    } catch (error) {
      console.error(error.response?.data?.message || "Failed to save movie.");
    }
  }

  return (
    <article className="movie-card" onClick={onClick}>
      <img
        className="movie-card-image"
        src={getPosterUrl(posterPath)}
        alt={title}
      />

      <div className="movie-card-body">
        <h3 className="movie-card-title">{title}</h3>
        <p className="movie-card-year">{year}</p>

        {showAddButton && (
          <button
            className="movie-card-action"
            onClick={handleAddToList}
            disabled={isSaved}
          >
            {isSaved ? "Added ✓" : "+ My List"}
          </button>
        )}
      </div>
    </article>
  );
}

export default MovieCard;
