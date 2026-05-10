import React from "react";
import { useContext } from "react";
import UserContext from "../context/UserContext";

export default function Profiles(){
    const {user} = useContext(UserContext);
    if(!user){
        return <div>Pleae Login</div>
    }
    return <div>Welcome {user.userName}</div>
}