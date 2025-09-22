import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"; // your logo image

function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="App Logo" className="navbar-logo" />
        <h2 className="navbar-title">Ticket Booking</h2>
      </div>

      <ul className="navbar-links">
        <li>
          {/* Change this path */}
          <Link to="/movies">Movies</Link>
        </li>
        <li>
          {/* Change this path */}
          <Link to="/concerts">Concerts</Link>
        </li>
        <li>
          {/* Change this path */}
          <Link to="/sports">Sports</Link>
        </li>
      </ul>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
