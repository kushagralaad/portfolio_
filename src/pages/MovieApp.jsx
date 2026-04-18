import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const API_KEY = "af07bc25";

const MovieApp = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [trending, setTrending] = useState([]); // ✅ MISSING STATE FIXED

  // ✅ FIXED: useEffect INSIDE component
  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const titles = ["Inception", "Interstellar", "Batman"];

        const results = await Promise.all(
          titles.map((t) =>
            axios.get(`https://www.omdbapi.com/?t=${t}&apikey=${API_KEY}`)
          )
        );

        const validMovies = results
          .map((r) => r.data)
          .filter((m) => m.Response === "True");

        setTrending(validMovies);
      } catch (e) {
        console.log(e);
      }
    };

    fetchTrending();
  }, []);

  const searchMovie = async () => {
    if (!query) return;
    setLoading(true);

    const res = await axios.get(
      `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
    );

    setMovies(res.data.Search || []);
    setSelected(null);
    setLoading(false);
  };

  const getMovieDetails = async (id) => {
    setLoading(true);

    const res = await axios.get(
      `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
    );

    setSelected(res.data);
    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <div className="netflix-page">

        {/* SEARCH */}
        <div className="search-container">
          <h1>🎬 Movie Explorer</h1>

          <div className="search-box glass">
            <input
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchMovie()}
            />
          </div>
        </div>

        {/* TRENDING */}
        {!selected && (
          <div className="trending">
            <h2>🔥 Trending</h2>

            <div className="trending-row">
              {trending.map((t, i) => (
                <motion.img
                  key={i}
                  src={
                    t.Poster !== "N/A"
                      ? t.Poster
                      : "https://via.placeholder.com/150"
                  }
                  alt={t.Title}
                  whileHover={{ scale: 1.1 }}
                />
              ))}
            </div>
          </div>
        )}

        {/* GRID */}
        {!selected && (
          <div className="movie-grid">
            {movies.map((m) => (
              <motion.div
                key={m.imdbID}
                className="movie-item"
                whileHover={{ scale: 1.1 }}
                onClick={() => getMovieDetails(m.imdbID)}
              >
                <img src={m.Poster} alt="poster" />
                <div className="overlay">{m.Title}</div>
              </motion.div>
            ))}
          </div>
        )}

        {/* HERO */}
        {selected && (
          <motion.div
            className="movie-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div
              className="backdrop"
              style={{ backgroundImage: `url(${selected.Poster})` }}
            ></div>

            <img src={selected.Poster} alt="poster" />

            <div className="movie-details">
              <button onClick={() => setSelected(null)} className="back-btn">
                ← Back
              </button>

              <h2>{selected.Title}</h2>

              <p className="meta">
                ⭐ {selected.imdbRating} • {selected.Year}
              </p>

              <p>{selected.Plot}</p>

              <div className="platforms">
                <a href="#">Netflix</a>
                <a href="#">Prime</a>
                <a href="#">Hotstar</a>
              </div>
            </div>
          </motion.div>
        )}

        {/* ARCHITECTURE */}
        <div className="architecture">
          <h2>⚙️ Backend Thinking</h2>

          <div className="arch-grid">
            <div className="arch-card">Debounced Search</div>
            <div className="arch-card">OMDB API Integration</div>
            <div className="arch-card">Caching Ready (Redis)</div>
            <div className="arch-card">Scalable Design</div>
          </div>
        </div>

      </div>
    </>
  );
};

export default MovieApp;