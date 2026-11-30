
import { RequestHandler, Request, Response, NextFunction } from "express";
import { jwtHelper } from "../utils/jwtHelper";
import { JwtPayload } from "jsonwebtoken";
import { userInfo } from "node:os";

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
        throw new Error("Unauthorized access!!")
    }
}

const authorizedRole=(...roles: string[])=>{
    return (req: Request, res: Response, next: NextFunction)=>{
        if(!req.user || !roles.includes(req.user.role)){
            throw new Error("Forbidden: You don't have access!!")
        }
        next()
    }
}


export default {verifyToken, authorizedRole}