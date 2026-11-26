import { pool } from "../../config/db";
import { jwtHelper } from "../../utils/jwtHelper";
import { passwordHelper } from '../../utils/passwordHelper';
import { IUser } from "./auth.interface";

const registerUserIntoDB = async (payload: IUser) => {
    const { name, email, password, role } = payload
    const hashPassword = await passwordHelper.hashPassword(password)
    const result = await pool.query(`
            INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role`, [name, email, hashPassword, role]
    );
    return result
}

const login = async (email:string, password:string)=>{
    const user = await pool.query(` 
        SELECT * FROM users WHERE email = $1
        `, [email]
    )
    if(!user.rows[0]) {
        throw new Error("Invalid Email!")
    }
    const matchedPass = await passwordHelper.comparePassword(password, user.rows[0].password)
    if (!matchedPass){
        throw new Error("Invalid password!")
    }

    const jwt = {
        id: user.rows[0].id,
        email: user.rows[0].email,
        role: user.rows[0].role
    }
    const token = jwtHelper.generateToken(jwt)
    return {user, token}
}


export const authService = {
    registerUserIntoDB,
    login,
}