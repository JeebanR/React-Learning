import express from "express";
import cors from 'cors';
import { getUsers } from "./user.js";



const app = express();
app.use(cors()); 
const PORT = 3000;

app.get("/", getUsers)

app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`)
})