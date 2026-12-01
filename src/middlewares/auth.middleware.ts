
import { RequestHandler, Request, Response, NextFunction } from "express";
import { jwtHelper } from "../utils/jwtHelper";
import { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async(req, res, next)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader){
        throw new Error("Unauthorized access!!")
    }

    try {
        const decoded = jwtHelper.verifyToken(authHeader)
        req.user = decoded as JwtPayload
        next()
    } catch {
        const error = new Error("Unauthorized access!!")
        error.statusCode = 401
        throw error
    }
}

const authorizedRole=(...roles: string[])=>{
    return (req: Request, res: Response, next: NextFunction)=>{
        if(!req.user || !roles.includes(req.user.role)){
            const error = new Error("Forbidden: You don't have access!!")
            error.statusCode = 403
            throw error
        }
        next()
    }
}


export default {verifyToken, authorizedRole}