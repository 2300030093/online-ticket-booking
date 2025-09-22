import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SeatsPage = ({ selectedEvent, setSelectedSeats }) => {
  const navigate = useNavigate();
  const [chosenSeats, setChosenSeats] = useState([]);

  // Example seat layout (rows A–C, 5 seats each)
  const rows = ["A", "B", "C"];
  const seatsPerRow = 5;

  const toggleSeat = (seat) => {
    if (chosenSeats.includes(seat)) {
      setChosenSeats(chosenSeats.filter((s) => s !== seat));
    } else {
      setChosenSeats([...chosenSeats, seat]);
    }
  };

  const handleConfirm = () => {
    setSelectedSeats(chosenSeats);
    navigate("/payment");
  };

  if (!selectedEvent) {
    return (
      <div className="page-container">
        <h2>Please select a movie, concert, or sport first.</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>🎟️ Seat Selection for {selectedEvent.title}</h1>

      <div className="seats-grid">
        {rows.map((row) =>
          Array.from({ length: seatsPerRow }, (_, i) => {
            const seat = `${row}${i + 1}`;
            const isSelected = chosenSeats.includes(seat);

            return (
              <button
                key={seat}
                className={`seat ${isSelected ? "selected" : ""}`}
                onClick={() => toggleSeat(seat)}
              >
                {seat}
              </button>
            );
          })
        )}
      </div>

      {chosenSeats.length > 0 && (
        <div className="summary">
          <h3>Selected Seats: {chosenSeats.join(", ")}</h3>
          <button className="btn" onClick={handleConfirm}>
            Confirm Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default SeatsPage;
