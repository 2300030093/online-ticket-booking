import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import LoginRegisterPage from "./pages/LoginRegisterPage.jsx";
import MoviesPage from "./pages/MoviesPage.jsx";
import ConcertsPage from "./pages/ConcertsPage.jsx";
import SportsPage from "./pages/SportsPage.jsx";
import SeatsPage from "./pages/SeatsPage.jsx";
import PaymentPage from "./pages/PaymentPage.jsx";
import TicketPage from "./pages/TicketPage.jsx";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  
  const [selectedEvent, setSelectedEvent] = useState(
    JSON.parse(localStorage.getItem("selectedEvent")) || null
  );
  const [selectedSeats, setSelectedSeats] = useState(
    JSON.parse(localStorage.getItem("selectedSeats")) || []
  );
  const [paymentDone, setPaymentDone] = useState(
    localStorage.getItem("paymentDone") === "true"
  );

  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem("selectedEvent", JSON.stringify(selectedEvent));
  }, [selectedEvent]);

  useEffect(() => {
    localStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
  }, [selectedSeats]);

  useEffect(() => {
    localStorage.setItem("paymentDone", paymentDone);
  }, [paymentDone]);

  const handleSetSelectedEvent = (event) => {
    setSelectedEvent(event);
    localStorage.setItem("selectedEvent", JSON.stringify(event));
  };
  
  const handleSetSelectedSeats = (seats) => {
    setSelectedSeats(seats);
    localStorage.setItem("selectedSeats", JSON.stringify(seats));
  };

  const handleSetPaymentDone = (done) => {
    setPaymentDone(done);
    localStorage.setItem("paymentDone", done);
  };

  return (
    <div className="App">
      {location.pathname !== "/" && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        <Route
          path="/"
          element={<LoginRegisterPage setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route
          path="/movies"
          element={
            isLoggedIn ? (
              <MoviesPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />
        <Route
          path="/concerts"
          element={
            isLoggedIn ? (
              <ConcertsPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />
        <Route
          path="/sports"
          element={
            isLoggedIn ? (
              <SportsPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />
        
        <Route
          path="/main/movies"
          element={
            isLoggedIn ? (
              <MoviesPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />
        <Route
          path="/main/concerts"
          element={
            isLoggedIn ? (
              <ConcertsPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />
        <Route
          path="/main/sports"
          element={
            isLoggedIn ? (
              <SportsPage setSelectedEvent={handleSetSelectedEvent} />
            ) : (
              <p>Please login first.</p>
            )
          }
        />

        <Route
          path="/seats"
          element={
            selectedEvent ? (
              <SeatsPage
                selectedEvent={selectedEvent}
                setSelectedSeats={handleSetSelectedSeats}
              />
            ) : (
              <p>Please select an event first.</p>
            )
          }
        />

        <Route
          path="/payment"
          element={
            selectedSeats.length > 0 ? (
              <PaymentPage
                event={selectedEvent}
                seats={selectedSeats}
                setPaymentDone={handleSetPaymentDone}
              />
            ) : (
              <p>Please select seats first.</p>
            )
          }
        />

        <Route
          path="/ticket"
          element={
            paymentDone ? (
              <TicketPage event={selectedEvent} seats={selectedSeats} />
            ) : (
              <p>Complete payment first.</p>
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;
