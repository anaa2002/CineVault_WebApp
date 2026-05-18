import { useEffect, useState } from "react";
import { getMovieDetails, getMovieTrailers } from "../api/movieApi";
import { getBackdropUrl, getPosterUrl } from "../utils/imageHelpers";
import { useSavedList } from "../context/SavedListContext";

function MovieDetailsModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [trailers, setTrailers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const { isMovieSaved, saveMovie } = useSavedList();

  const tmdbId = movie?.id || movie?.tmdbId;
  const movieForSavedCheck = movie ? { ...movie, id: tmdbId } : null;
  const isSaved = movieForSavedCheck ? isMovieSaved(movieForSavedCheck) : false;

  useEffect(() => {
    if (!tmdbId) return;

    async function loadDetails() {
      try {
        setIsLoading(true);
        setError("");

        const [detailsResponse, trailersResponse] = await Promise.all([
          getMovieDetails(tmdbId),
          getMovieTrailers(tmdbId),
        ]);

        setDetails(detailsResponse.data.data);
        setTrailers(trailersResponse.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load movie details.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadDetails();
  }, [tmdbId]);

  if (!movie) return null;

  const displayMovie = details || movie;

  const title = displayMovie.title || displayMovie.name;
  const posterPath = displayMovie.poster_path || displayMovie.posterPath;
  const backdropPath = displayMovie.backdrop_path || displayMovie.backdropPath;

  const year =
    displayMovie.release_date?.slice(0, 4) ||
    displayMovie.first_air_date?.slice(0, 4) ||
    displayMovie.releaseDate?.slice(0, 4) ||
    "Unknown";

  const rating =
    displayMovie.vote_average || displayMovie.voteAverage
      ? Number(displayMovie.vote_average || displayMovie.voteAverage).toFixed(1)
      : "N/A";

  const trailer = trailers[0];

  async function handleSave() {
    if (!movieForSavedCheck) return;

    try {
      await saveMovie(movieForSavedCheck);
    } catch (error) {
      console.error(error.response?.data?.message || "Failed to save movie.");
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="movie-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div
          className="movie-modal-hero"
          style={{
            backgroundImage: `linear-gradient(to top, #111 0%, rgba(17,17,17,0.7) 45%, rgba(17,17,17,0.2) 100%), url(${getBackdropUrl(
              backdropPath,
            )})`,
          }}
        />

        <div className="movie-modal-content">
          {isLoading && <p className="modal-status">Loading details...</p>}

          {error && <p className="modal-error">{error}</p>}

          {!isLoading && !error && (
            <>
              <div className="movie-modal-main">
                <img
                  className="movie-modal-poster"
                  src={getPosterUrl(posterPath)}
                  alt={title}
                />

                <div className="movie-modal-info">
                  <h2>{title}</h2>

                  <p className="movie-modal-meta">
                    {year} • ⭐ {rating}
                    {details?.runtime ? ` • ${details.runtime} min` : ""}
                  </p>

                  {details?.genres?.length > 0 && (
                    <div className="movie-modal-genres">
                      {details.genres.map((genre) => (
                        <span key={genre.id}>{genre.name}</span>
                      ))}
                    </div>
                  )}

                  <p className="movie-modal-overview">
                    {displayMovie.overview || "No overview available."}
                  </p>

                  <div className="movie-modal-actions">
                    {trailer && (
                      <a
                        className="movie-modal-button primary"
                        href={`https://www.youtube.com/watch?v=${trailer.key}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        ▶ Watch Trailer
                      </a>
                    )}

                    <button
                      className="movie-modal-button secondary"
                      onClick={handleSave}
                      disabled={isSaved}
                    >
                      {isSaved ? "Added ✓" : "+ My List"}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default MovieDetailsModal;
