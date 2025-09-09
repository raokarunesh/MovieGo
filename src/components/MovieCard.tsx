import React, { type FC } from "react";
import type { Movie } from "../types/Movie.ts";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="rounded-lg overflow-hidden shadow-lg bg-base-100">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-100 object-cover"
      />
      <div className="p-2">
        <h3 className="font-bold text-md">{movie.title}</h3>
        <p className="text-sm text-gray-400">{movie.release_date}</p>
      </div>
    </div>
  );
};

export default MovieCard;
