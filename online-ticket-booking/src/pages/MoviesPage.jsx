import React from "react";
import { useNavigate } from "react-router-dom";

const MoviesPage = ({ setSelectedEvent }) => {
  const navigate = useNavigate();

  const movies = [
    { id: 1, title: "Inception", desc: "A sci-fi thriller by Christopher Nolan." },
    { id: 2, title: "Avengers: Endgame", desc: "Epic superhero film from Marvel." },
    { id: 3, title: "Interstellar", desc: "Exploring space and time travel." }
  ];

  const handleBook = (movie) => {
    setSelectedEvent(movie);
    navigate("/seats");
  };

  return (
    <div className="page-container">
      <h1>🎬 Movies</h1>
      <div className="card-container">
        {movies.map((movie) => (
          <div key={movie.id} className="card">
            <h3>{movie.title}</h3>
            <p>{movie.desc}</p>
            <button className="btn" onClick={() => handleBook(movie)}>
              Book Tickets
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesPage;
