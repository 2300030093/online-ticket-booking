import React from "react";
import { useNavigate } from "react-router-dom";

const SportsPage = ({ setSelectedEvent }) => {
  const navigate = useNavigate();

  const sports = [
    { id: 1, title: "IPL 2025", desc: "Exciting T20 cricket tournament." },
    { id: 2, title: "FIFA World Cup", desc: "Cheer for your favorite football team." },
    { id: 3, title: "Wimbledon", desc: "Grand Slam tennis championship." }
  ];

  const handleBook = (sport) => {
    setSelectedEvent(sport);
    navigate("/seats");
  };

  return (
    <div className="page-container">
      <h1>🏟️ Sports</h1>
      <div className="card-container">
        {sports.map((sport) => (
          <div key={sport.id} className="card">
            <h3>{sport.title}</h3>
            <p>{sport.desc}</p>
            <button className="btn" onClick={() => handleBook(sport)}>
              Book Tickets
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SportsPage;
