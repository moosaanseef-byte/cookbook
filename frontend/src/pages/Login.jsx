import {useNavigate} from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Login(){
    const navigate = useNavigate();
    const {login} = useAuth();

    const[email,setEmail]= useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState("");

    async function handleSubmit(e){
        e.preventDefault();
        setError("");
        try{
            const response = await axios.post(
                "http://localhost:3000/api/auth/login",
                { email,password }
            );

            const user = response.data.user;
            const token = response.data.token;

            login(user,token);
            if(user.role == "admin"){
                navigate("/admin");
            }else{
            navigate("/dashboard");
        }
        } catch(error){
            setError(
                error.response?.data?.message || "Login Failed"
            );
        }
    }

    return (
        <div>
            <h1>Login</h1>
            <p> Login to your CookBook account.</p>
            <form onSubmit={handleSubmit}>
                <input
                type="email"
                placeholder="Enter email"
                onChange={(e)=> setEmail(e.target.value)}
                required/>
                <br /><br/>

                  <input
                type="password"
                placeholder="Enter password"
                onChange={(e)=> setPassword(e.target.value)}
                required/>
                <br /><br/>

                <button className="btn-primary" type="submit">Login</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
}
export default Login;
