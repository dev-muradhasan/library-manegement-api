import { pool } from "../../config/db";
import { jwtHelper } from "../../utils/jwtHelper";
import { passwordHelper } from '../../utils/passwordHelper';
import { IUser } from "./auth.interface";

const registerUserIntoDB = async (payload: IUser) => {
    const { name, email, password } = payload
    const role = payload.role ?? "member"
    const hashPassword = await passwordHelper.hashPassword(password)
    const result = await pool.query(`
            INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role`, [name, email, hashPassword, role]
    );
    return result
}

const login = async (email:string, password:string)=>{
    const userExists = await pool.query(` 
        SELECT * FROM users WHERE email = $1
        `, [email]
    )
    const user = userExists.rows[0]
    if(!user){
        throw new Error("Invalid Email or Password!")
    }
    const matchedPass = await passwordHelper.comparePassword(password, user.password)
    if (!matchedPass) {
        throw new Error("Invalid Email or Password!")
    }

    const jwt = {
        id: user.id,
        email: user.email,
        role: user.role
    }
    const token = jwtHelper.generateToken(jwt)
    return {user, token}
}


export const authService = {
    registerUserIntoDB,
    login,
}