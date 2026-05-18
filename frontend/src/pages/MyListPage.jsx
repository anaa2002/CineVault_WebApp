import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { useSavedList } from "../context/SavedListContext";
import { useState } from "react";
import MovieDetailsModal from "../components/MovieDetailsModal";
import Footer from "../components/Footer";

function MyListPage() {
  const { savedItems, isLoadingSavedItems, unsaveMovie } = useSavedList();
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <main className="my-list-page">
      <Navbar />

      <section className="my-list-content">
        <div className="my-list-header">
          <h1>My List</h1>
          <p>Your saved films, gathered in one little vault.</p>
        </div>

        {isLoadingSavedItems && (
          <p className="my-list-status">Loading your list...</p>
        )}

        {!isLoadingSavedItems && savedItems.length === 0 && (
          <div className="my-list-empty">
            <h2>Your vault is empty.</h2>
            <p>Save movies from Home or Search and they will appear here.</p>
          </div>
        )}

        {!isLoadingSavedItems && savedItems.length > 0 && (
          <div className="my-list-grid">
            {savedItems.map((item) => (
              <div
                className="my-list-item"
                key={`${item.mediaType}-${item.tmdbId}`}
              >
                <MovieCard
                  movie={item}
                  showAddButton={false}
                  onClick={() => setSelectedMovie(item)}
                />
                <button
                  className="my-list-remove"
                  onClick={() => unsaveMovie(item.tmdbId, item.mediaType)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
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

export default MyListPage;
