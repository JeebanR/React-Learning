import { useState, useEffect } from "react";

function Users(){
      const [data, setData] = useState(null);
    
      useEffect(() => {
        fetch("http://localhost:3000/")
          .then(res => res.json())
          .then(data => setData(data))
          .catch(err => console.error(err));
      }, []);
      return <>
      {data ? JSON.stringify(data) : "Looding...."}
      </>
    
}

export default Users;