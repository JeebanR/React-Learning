import { userData } from "../assets/userData.js";
import { pool } from "../dao/dbConnecion.js";
export async function getUserData(req, res){
    try{
        const client = await pool.connect();
        const result = await client.query("select * from users");
        console.log("result: ", JSON.stringify(result));
        res.send(result.rows)
    }catch(error){
        console.log("Error while fetching user data ::", error);
    }
}
