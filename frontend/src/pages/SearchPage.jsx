import { useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../api/searchApi";
import MovieDetailsModal from "../components/MovieDetailsModal";
import Footer from "../components/Footer";

function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanQuery = query.trim();

    if (!cleanQuery) {
      setError("Please type something to search.");
      return;
    }

    try {
      setIsSearching(true);
      setError("");
      setHasSearched(true);

      const response = await searchMovies(cleanQuery);
      setResults(response.data.data);
    } catch (error) {
      setError(error.response?.data?.message || "Search failed.");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <main className="search-page">
      <Navbar />

      <section className="search-content">
        <div className="search-header">
          <h1>Search CineVault</h1>
          <p>Find movies from the archive.</p>
        </div>

        <form className="search-form" onSubmit={handleSubmit}>
          <input
            className="search-input"
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button className="search-button" type="submit">
            Search
          </button>
        </form>

        {isSearching && <p className="search-status">Searching...</p>}
        {error && <p className="search-error">{error}</p>}

        {!isSearching && hasSearched && !error && results.length === 0 && (
          <p className="search-status">No results found.</p>
        )}

        {!isSearching && results.length > 0 && (
          <section className="search-results">
            <h2>Results</h2>

            <div className="search-grid">
              {results.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => setSelectedMovie(movie)}
                />
              ))}
            </div>
          </section>
        )}
      </section>
      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      <Footer />
    </main>
  );
}

export default SearchPage;
