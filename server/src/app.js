import express from "express"
import { authRouter } from "./modules/auth/auth.routes.js"
import globalErrorHanlder from "./common/middleware/error.middleware.js"
import { authenticationMiddleware } from "./modules/auth/auth.middleware.js"



export function createExpressServer() {
    
    const app = express()

    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))
    app.use(authenticationMiddleware())

    
    
    app.get("/health", (req, res) => {
        return res.status(200).json({
            success: true,
            message: "Server is healthy",
            uptime: Math.floor(process.uptime())
        })
    })
    
    app.use('/auth', authRouter)


    app.use(globalErrorHanlder)

    return app
}
