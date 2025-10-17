import React, { useState } from "react";
import { loginUser, registerUser } from "../api";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    loginUser({ username, password })
    .then((res) => {
        localStorage.setItem("accessToken", res.data.access);
        localStorage.setItem("refreshToken", res.data.refresh);
        localStorage.setItem("isSuperuser", res.data.is_superuser); // ✅ save this
        onLogin();
    })
    .catch(() => setError("Invalid credentials"));

  };

  const handleRegister = (e) => {
    e.preventDefault();
    registerUser({ username, password })
      .then(() => {
        alert("Registration successful! Please log in.");
        setIsRegistering(false);
        setError("");
      })
      .catch(() => setError("Registration failed"));
  };

  return (
    <div className="login-container">
      <h2>{isRegistering ? "Register" : "Login"}</h2>
      {error && <p className="error">{error}</p>}

      {isRegistering ? (
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide Password" : "Show Password"}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit">Register</button>
          <p>
            Already have an account?{" "}
            <button type="button" onClick={() => setIsRegistering(false)}>
              Login
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide Password" : "Show Password"}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit">Login</button>
          <p>
            Don't have an account?{" "}
            <button type="button" onClick={() => setIsRegistering(true)}>
              Register
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default Login;
