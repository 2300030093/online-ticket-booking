import React from "react";
import { useNavigate } from "react-router-dom";
import events from "../data/events";

function EventListPage({ setSelectedEvent }) {
  const navigate = useNavigate();

  const handleSelect = (event) => {
    setSelectedEvent(event);
    navigate("/seats");
  };

  return (
    <div className="event-list">
      <h2>Available Events</h2>
      <div className="event-container">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <h3>{event.name}</h3>
            <p>{event.date}</p>
            <p>{event.location}</p>
            <button onClick={() => handleSelect(event)}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventListPage;
