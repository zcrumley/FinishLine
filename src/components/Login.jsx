import {useState} from "react";
export default function Login(){
    const [username, setUserName] = useState("");
    const [ password, setPassword] = useState("");
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log("Username:", username);
        console.log("Password:", password);
    }
    return(
        <>
            <form className = "login-page" onSubmit = {handleSubmit}>
                <label htmlfor ="username"> UserName:</label>
                <input value = {username}  onChange={(e) => setUserName(e.target.value)} type = "text" name = "username" placeholder ="UserName" id="username"></input>
                <label htmlfor = "password">Password:</label>
                <input value ={password} onChange={(e) => setPassword(e.target.value)} type ="password" name = "password" placeholder = "Password" id="password"></input>
                <button className="login-button">Login </button>

            </form>


        </>
    )
}