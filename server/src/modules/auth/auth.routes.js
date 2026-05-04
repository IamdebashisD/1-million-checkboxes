import { Router } from "express"
import AuthenticationController from "./auth.controller.js"
import { authenticationMiddleware, restrictToAuthenticatedUser } from "./auth.middleware.js"


const authenticationController = new AuthenticationController()
export const authRouter = Router()

authRouter.post('/sign-up', authenticationController.signup.bind(authenticationController))
authRouter.post('/sign-in', authenticationController.signin.bind(authenticationController))
authRouter.get('/get-me', restrictToAuthenticatedUser(), authenticationController.getMe.bind(authenticationController))


