import React from "react";
import { useState,useContext } from "react";
import UserContext from "../context/UserContext";

export default function Login(){
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const {setUser} = useContext(UserContext);

    const submitEvent = (e) =>{
        e.preventDefault();
        setUser({userName, password});
    } 

    return (
        <div>
            <h2>Login</h2>
        <input type="text" name="" id="" placeholder="userName" onChange={(e)=>setUserName(e.target.value)}/>
        
        <input type="password" placeholder="password" onChange={(e)=>setPassword(e.target.value)} />
        <button onClick={submitEvent}>Submit</button>
    </div>
    );
}