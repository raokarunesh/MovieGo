import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import type { Movie } from "../types/Movie";
import MovieCard from "../components/MovieCard";

const Search: React.FC = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const searchMovies = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await axios.get("https://api.themoviedb.org/3/search/movie", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          query,
          page,
        },
      });

      setResults(res.data.results || []);
      setTotalPages(res.data.total_pages || 1);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.length > 2) {
        setPage(1);
        searchMovies();
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delay);
  }, [query]);

  useEffect(() => {
    if (query.length > 2) {
      searchMovies();
    }
  }, [page]);

  return (
    <section className="flex flex-col min-h-screen p-6">
      {/* Main Content */}
      <div className="flex-grow">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold text-center mb-8"
        >
          Search Movies
        </motion.h1>

        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input input-bordered w-full max-w-xl rounded-2xl"
          />
        </div>

        {loading && (
          <p className="text-center text-lg text-gray-500">Searching...</p>
        )}

        {!loading && results.length === 0 && query.length > 2 && (
          <p className="text-center text-lg text-red-500">
            No results found for "{query}"
          </p>
        )}

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6"
        >
          {results.map((movie) => (
            <motion.div
              key={movie.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <MovieCard movie={movie} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="footer items-center p-4 bg-base-200 text-base-content mt-10">
        <aside className="items-center grid-flow-col">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fillRule="evenodd"
            clipRule="evenodd"
            className="fill-current"
          >
            <path d="M22.672 15.226l-2.432.811..."></path>
          </svg>
          <p>Copyright © {new Date().getFullYear()} - All rights reserved</p>
        </aside>
        <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
          {/* Add your social icons here */}
        </nav>
      </footer>
    </section>
  );
};

export default Search;
