import {useState} from "react";
export default function Login(){
    const [username, setUserName] = useState("");
    const [ password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log("Username:", username);
        console.log("Password:", password);
        
        
        const mockUsers = {
        userRaymond : "raymond",
        passwordRaymond : "password",
        userZach : "zachary",
        passwordZach : "password",
        userNuchari : "nuchari",
        passwordNuchari : "password"
    };
    if (username === mockUsers.userRaymond && password === mockUsers.passwordRaymond){
        setMessage ("Welcome")
    }
    else{
        setMessage ("No Good!!!!!!")
    }
    if (username === mockUsers.userZach && password === mockUsers.passwordZach){
        setMessage ("Welcome")
    }
    else{
        setMessage ("No Good!!!!!!")
    }
    if (username === mockUsers.userNuchari && password === mockUsers.passwordNuchari){
        setMessage ("Welcome")
    }
    else{
        setMessage ("No Good!!!!!!")
    }
    }

    return(
        <>
            <form className = "login-page" onSubmit = {handleSubmit}>
                <h2>Login :D</h2>
                <label htmlfor ="username"> UserName:</label>
                <input value = {username}  onChange={(e) => setUserName(e.target.value)} type = "text" name = "username" placeholder ="UserName" id="username"></input>
                <label htmlfor = "password">Password:</label>
                <input value ={password} onChange={(e) => setPassword(e.target.value)} type ="password" name = "password" placeholder = "Password" id="password"></input>
                <button className="login-button" type = "submit">Login </button>
                <p>{message}</p>

            </form>


        </>
    )
}