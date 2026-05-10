import React from "react";
import UserContext from "../context/UserContext";
import { useState, useContext } from "react";
import UserContextProvider from "../context/UserContextProvider";

export default function Login(){
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const {setUser} = useContext(UserContext);
    const handleSubmit = (e) =>{
        e.preventDefault();
        setUser({userName,password});
    }
    return(
        <>
        <h2>Login</h2>
            <input type="text"  value = {userName} onChange ={(e)=>{ setUserName(e.target.value)}} placeholder="username"/>
            <input type="password" value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="password" />
            <button onClick={handleSubmit}>Submit</button>
        </>
    );
}
