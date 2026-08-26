import express from "express"
import validation from "../../src/middlewares/validation.js"
import { loginSchema,registerSchema } from "../libs/schemas/auth.schema.js"
import authController from "../controllers/authController.js"
const router=express.Router()

router.post("/register",validation(registerSchema),authController.register)
router.post("/login",validation(loginSchema),authController.login)


export default router