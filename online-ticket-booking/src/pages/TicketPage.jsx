import React from "react";

function TicketPage({ event, seats }) {
  const ticketId = "TCKT-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="ticket-page">
      <h2>Your Ticket</h2>
      <div className="ticket-card">
        <h3>{event?.name}</h3>
        <p><strong>Date:</strong> {event?.date}</p>
        <p><strong>Location:</strong> {event?.location}</p>
        <p><strong>Seats:</strong> {seats.join(", ")}</p>
        <p><strong>Ticket ID:</strong> {ticketId}</p>
        <p><strong>Status:</strong> ✅ Payment Successful</p>
      </div>

      <button onClick={() => window.print()}>Download / Print Ticket</button>
    </div>
  );
}

export default TicketPage;
