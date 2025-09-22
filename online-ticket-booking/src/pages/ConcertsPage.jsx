import React from "react";
import { useNavigate } from "react-router-dom";

const ConcertsPage = ({ setSelectedEvent }) => {
  const navigate = useNavigate();

  const concerts = [
    { id: 1, title: "Arijit Singh Live", desc: "Feel the magic of soulful music." },
    { id: 2, title: "Coldplay Tour", desc: "Experience an electrifying concert." },
    { id: 3, title: "Classical Night", desc: "An evening of traditional tunes." }
  ];

  const handleBook = (concert) => {
    setSelectedEvent(concert);
    navigate("/seats");
  };

  return (
    <div className="page-container">
      <h1>🎵 Concerts</h1>
      <div className="card-container">
        {concerts.map((concert) => (
          <div key={concert.id} className="card">
            <h3>{concert.title}</h3>
            <p>{concert.desc}</p>
            <button className="btn" onClick={() => handleBook(concert)}>
              Book Tickets
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConcertsPage;
