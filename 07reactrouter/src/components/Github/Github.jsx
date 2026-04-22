import React, { useEffect, useState} from "react";
import { useLoaderData } from "react-router-dom";

export default function Github(){
    // const [data, setData] = useState(0);
    //     useEffect(()=>{
    //         fetch("https://api.github.com/users/JeebanR")
    //         .then((res)=>res.json())
    //         .then((data)=> setData(data));
    //     },[])
    const data = useLoaderData();
       return (
       <div className="bg-gray-500">
                <h1>Followers : {data.followers}</h1>
                <img src={data.avatar_url} alt="Github image" width={300} />
        </div>);
}

export const gitHubInfoLoader = async ()=>{
    const response = await fetch("https://api.github.com/users/JeebanR");
    return response.json();
}