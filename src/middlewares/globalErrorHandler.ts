import { Request, Response, NextFunction } from "express";

const globalErrorHandler = (err: any, req:Request, res: Response, next:NextFunction)=>{
    let statusCode = err.statusCode ?? 500
    let message = err.message || "Internal server error!"
    let errorDetails = err
    res.status(statusCode).send({
        success: false,
        message: message,
        error: errorDetails
    })
}

export default globalErrorHandler