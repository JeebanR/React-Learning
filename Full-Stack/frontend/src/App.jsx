import { useState } from "react";

import "./App.css";
import { useCallback } from "react";
import { useEffect } from "react";
import Users from "./components/Users";
import Header from "./components/Header/Header";

function App() {
  const [res, setResponse] = useState("");
  useEffect(() => {
    fetch("http://localhost:3069/")
      .then((res) => 
        res.text()
      )
      .then((data) => 
        setResponse(data)
      )
      .catch((error) => {
        console.log(error)
      });
  });
  return (
    <>
    <Header></Header>
      <h1>This is what I am getting from the backend : {res}</h1>
      <h2>Users Data</h2>
      <Users/>
    </>
  );
}

export default App;
