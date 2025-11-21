// src/pages/MoviesPage.js
import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get("/movies/").then((res) => setMovies(res.data));
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Movies</h2>
      {movies.length === 0 && <p>No movies found.</p>}
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <strong>{movie.title}</strong> ({movie.duration_minutes} mins){" "}
            <Link to={`/movies/${movie.id}/shows`}>View Shows</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MoviesPage;
