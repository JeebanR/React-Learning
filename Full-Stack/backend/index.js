import express, { application } from "express";
import cors from "cors";
import { getUserData } from "./helper/userHelper.js";

const App = express();

const PORT = 3069;

App.use(cors());

App.get("/", (req, res)=>{
    res.send(`Banda Banda Banda`)
})

App.post("/register", userRegistration)

App.get("/users", getUserData)

App.listen(PORT, ()=>{
    console.log(`App is listening on ${PORT} port`)
})