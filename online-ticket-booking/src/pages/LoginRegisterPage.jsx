import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginRegisterPage({ setIsLoggedIn }) {
  const [isLogin, setIsLogin] = useState(true); // toggle login/register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); // only for register

  const navigate = useNavigate();

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();

    // Simple mock authentication
    if (email && password) {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true");
      navigate("/movies"); // after login go to Movies page
    } else {
      alert("Please enter valid email and password");
    }
  };

  // Handle register
  const handleRegister = (e) => {
    e.preventDefault();

    if (username && email && password) {
      alert("Registration successful! Please login.");
      setIsLogin(true); // switch to login after registering
      setUsername("");
      setEmail("");
      setPassword("");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? "Login" : "Register"}</h2>

        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>

        <p>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register here" : "Login here"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default LoginRegisterPage;
