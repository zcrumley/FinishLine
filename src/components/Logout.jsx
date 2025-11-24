import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Logout({ onLogout }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  function handleLogout(e) {
    e.preventDefault(); // prevent form from refreshing the page

    localStorage.removeItem("authToken");

    onLogout(); // This tells App.js to set isLoggedIn = false

    setMessage("You have been logged out.");

    navigate("/"); // send them to login screen or homepage
  }

  return (
    <form className="logout">
      <h2>Logout</h2>
      <button type="submit" onClick={handleLogout}>
        Logout</button>
      <p>{message}</p>
    </form>
  );
}
