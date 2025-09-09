import React, { type FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Movie } from "../types/Movie";
import MovieCard from "../components/MovieCard";
import axios from "axios";

// Maps genre names to TMDb IDs
const genreNameToId = (name: string): number => {
  const genres: { [key: string]: number } = {
    Action: 28,
    Adventure: 12,
    Animation: 16,
    Comedy: 35,
    Crime: 80,
    Documentary: 99,
    Drama: 18,
    Family: 10751,
    Fantasy: 14,
    History: 36,
    Horror: 27,
    Music: 10402,
    Mystery: 9648,
    Romance: 10749,
    ScienceFiction: 878,
    TVMovie: 10770,
    Thriller: 53,
    War: 10752,
    Western: 37,
  };
  return genres[name] ?? 0;
};

const Trending: FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filterGenre, setFilterGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("popularity");

  useEffect(() => {
    const fetchTrending = async () => {
      const { data } = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${
          import.meta.env.VITE_TMDB_API_KEY
        }`
      );
      setMovies(data.results);
    };
    fetchTrending();
  }, []);

  return (
    <section id="trending" className="min-h-screen p-15">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-3xl font-extrabold text-center p-15 rounded-4xl border-black/10 transition"
      >
        Trending
      </motion.h1>
      <div className="flex justify-end gap-4 mb-6">
        {/* Filter by Genre */}
        <select
          value={filterGenre}
          onChange={(e) => setFilterGenre(e.target.value)}
          className="select select-bordered"
        >
          <option value="All">All</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Horror">Horror</option>
          {/* Add more genres as needed */}
        </select>

        {/* Sort by */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="select select-bordered"
        >
          <option value="popularity">Popularity</option>
          <option value="vote_average">Rating</option>
          <option value="release_date">Release Date</option>
        </select>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6"
      >
        {movies
          .filter((movie) =>
            filterGenre === "All"
              ? true
              : movie.genre_ids.includes(genreNameToId(filterGenre))
          )
          .sort((a, b) => {
            if (sortBy === "popularity") return b.popularity - a.popularity;
            if (sortBy === "vote_average")
              return b.vote_average - a.vote_average;
            if (sortBy === "release_date")
              return (
                new Date(b.release_date).getTime() -
                new Date(a.release_date).getTime()
              );
            return 0;
          })
          .map((movie) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <MovieCard key={movie.id} movie={movie} />
            </motion.div>
          ))}
      </motion.div>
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

export default Trending;
