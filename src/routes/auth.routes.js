import express from "express"   
import { loginController, registerController,refreshTokenController,getMeController, logoutController } from "../controller/auth.controller.js"
import { verifyToken } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/register", registerController)
router.post("/login", loginController)
router.post("/refresh-token", refreshTokenController)
router.get("/me",verifyToken, getMeController)
router.post("/logout",verifyToken,logoutController)

export default router