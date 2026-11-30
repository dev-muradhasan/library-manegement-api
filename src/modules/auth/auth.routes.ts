import { Router } from "express";
import { authController } from "./auth.controller";
import authMiddleware from "../../middlewares/auth.middleware";

const authRouter = Router()

authRouter.post("/register", authController.register)
authRouter.post("/login", authMiddleware.verifyToken,  authController.login)

export default authRouter