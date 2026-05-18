import { useEffect, useState } from "react";
import {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getNowPlayingMovies,
} from "../api/movieApi";
import MovieRow from "../components/MovieRow";
import HeroBanner from "../components/HeroBanner";
import Navbar from "../components/Navbar";
import MovieDetailsModal from "../components/MovieDetailsModal";
import Footer from "../components/Footer";

function HomePage() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);

  const [isLoadingMovies, setIsLoadingMovies] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        setIsLoadingMovies(true);
        setError("");
        const [
          trendingResponse,
          popularResponse,
          topRatedResponse,
          upcomingResponse,
          nowPlayingResponse,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
          getNowPlayingMovies(),
        ]);

        setTrendingMovies(trendingResponse.data.data);
        setPopularMovies(popularResponse.data.data);
        setTopRatedMovies(topRatedResponse.data.data);
        setUpcomingMovies(upcomingResponse.data.data);
        setNowPlayingMovies(nowPlayingResponse.data.data);
      } catch (error) {
        setError(error.response?.data?.message || "Failed to load movies.");
      } finally {
        setIsLoadingMovies(false);
      }
    }

    loadMovies();
  }, []);

  if (isLoadingMovies) {
    return <h1 className="home-loading">Loading movies...</h1>;
  }

  if (error) {
    return <p className="home-error">{error}</p>;
  }

  return (
    <main className="home-page">
      <Navbar />

      <HeroBanner movie={trendingMovies[0]} onMoreInfo={setSelectedMovie} />
      <div className="home-content">
        <MovieRow
          title="Trending Now"
          movies={trendingMovies}
          onMovieClick={setSelectedMovie}
        />
        <MovieRow
          title="Popular Movies"
          movies={popularMovies}
          onMovieClick={setSelectedMovie}
        />
        <MovieRow
          title="Top Rated"
          movies={topRatedMovies}
          onMovieClick={setSelectedMovie}
        />
        <MovieRow
          title="Upcoming"
          movies={upcomingMovies}
          onMovieClick={setSelectedMovie}
        />
        <MovieRow
          title="Now Playing"
          movies={nowPlayingMovies}
          onMovieClick={setSelectedMovie}
        />
      </div>

      <Footer />
      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </main>
  );
}

export default HomePage;
