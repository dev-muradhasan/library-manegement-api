import app from "./app";
import config from "./config";
import { pool } from "./config/db";
import { initDatabase } from "./config/initDB";

const startServer = async() =>{
    try {
        const time = await pool.query(`SELECT NOW()`)
        console.log('database connected successfully on:', time.rows[0].now);
        app.listen(config.port, () => {
            console.log(`This app listening on port: ${config.port}`);
        });

        initDatabase()
        
    } catch (error) {
        console.log("Failed to connect server", error);
    }
}

startServer()