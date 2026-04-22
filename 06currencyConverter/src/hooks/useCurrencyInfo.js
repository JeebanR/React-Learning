//Here this file you can keep it jsx or js, depends on what you are returning.
//If you are not returning any html things then keep it as js
import {useState, useEffect} from "react";

function UseCurrencyInfo(currency){
    const [data, setData] = useState({});
    useEffect(()=>{
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
        .then((res)=> res.json())
        .then((res)=>setData(res[currency]))
        console.log("The data we recieved ::", data);
    },[currency]);

    console.log(data);
    return data;

};
export default UseCurrencyInfo;