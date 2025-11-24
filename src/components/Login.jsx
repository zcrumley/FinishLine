import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // simplified user logins
    // if time permits we can add a create user name and password and store them hashed in an array

    const mockUsers = {
      raymond: "password",
      zachary: "password",
      nuchari: "password",
    };

    // normalize username: trim spaces + lowercase
    const normalized = username.trim().toLowerCase();

    if (mockUsers[normalized] === password) {
      setMessage("Welcome!");

      // pass the normalized username up to App
      onLogin(normalized); // sets status to logged in
    } else {
      setMessage("Invalid username or password"); // feel free to adjust the message
    }
  };

  return (
    <form className="login-page" onSubmit={handleSubmit}>
      <h2>Login</h2>

      <label htmlFor="username">Username:</label>
      <input
        value={username}
        onChange={(e) => setUserName(e.target.value)}
        type="text"
        id="username"
      />

      <label htmlFor="password">Password:</label>
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        id="password"
      />

      <button type="submit">Login</button>
      <p>{message}</p>
    </form>
  );
}
