import { pool } from "../dao/dbConnecion";

export async function userRegistration(req, res){
    try{
        const client = await pool.connect();
        if(req.body)
    }catch(error){
        console.log("Error while registring the user::", error);
    }
}