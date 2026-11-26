import { RequestHandler } from "express";
import { authService } from "./auth.service";

const register: RequestHandler = async (req, res, next) => {
    try {
        const result = await authService.registerUserIntoDB(req.body)
        res.status(201).send({
            success: true,
            message: 'User registered successfully!',
            data: result.rows[0]
        })
    } catch (error) {
        res.status(500).send({
            success: false,
            message: 'Something went wrong!',
            error: error
        })
    }
}

const login: RequestHandler = async (req, res, next) => {
    try {
        const {email, password} = req.body
        const {user, token} = await authService.login(email, password)
        delete user.rows[0].password
        res.status(200).send({
            success: true,
            message: 'User Logged in successfully!',
            data: user.rows[0]
        })
    } catch (error: any) {
        res.status(500).send({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

export const authController = {
    register,
    login,
}