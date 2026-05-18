import { getBackdropUrl } from "../utils/imageHelpers";

function HeroBanner({ movie, onMoreInfo }) {
  if (!movie) return null;

  const title = movie.title || movie.name;
  const releaseYear =
    movie.release_date?.slice(0, 4) ||
    movie.first_air_date?.slice(0, 4) ||
    "Unknown";

  const backgroundImage = `linear-gradient(
    to right,
    rgba(0, 0, 0, 0.92),
    rgba(0, 0, 0, 0.55),
    rgba(0, 0, 0, 0.15)
  ), url(${getBackdropUrl(movie.backdrop_path)})`;

  return (
    <section className="hero-banner" style={{ backgroundImage }}>
      <div className="hero-content">
        <p className="hero-label">Featured Today</p>

        <h1 className="hero-title">{title}</h1>

        <p className="hero-meta">
          {releaseYear} • ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
        </p>

        <p className="hero-overview">{movie.overview}</p>

        <div className="hero-actions">
          <button
            className="hero-button primary"
            onClick={() => onMoreInfo?.(movie)}
          >
            ▶ View Details
          </button>

          <button
            className="hero-button secondary"
            onClick={() => onMoreInfo?.(movie)}
          >
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
