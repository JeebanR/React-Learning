import React from "react";

const Sum = React.memo(({number})=>{
    let count = 0;  
    console.log("Sum rendering")
    for(let i = 1; i<= number;i++){
        count  += i;
    }
    return (
        <h1>Sum is : {count}</h1>
    );
})

export default Sum;