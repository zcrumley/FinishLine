import {useState} from "react;"
import { useNavigate } from "react-router-dom";



export default function Logout({ onLogout }){
const LogoutButton = () => {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setIsLoggedIn(false);
        navigate('/login');
    }
}



return(
    <form className="logout">
        <h2>Logout</h2>
        <button onClick={handleLogout}>Logout</button>
        <p>{message}</p>
    </form>
);
}