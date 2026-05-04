import ApiError from "../../common/utils/api-error.js"
import { verifyAccessToken } from "../../common/utils/jwt.utils.js"


export function authenticationMiddleware() {

    return function (req, res, next) { 
        const authHeader = req.headers['authorization']
        if (!authHeader) return next()
        
        if (!authHeader?.startsWith('Bearer')) throw ApiError.unauthorized('Authorization token must starts with bearer')
        
        const token = authHeader.split(' ')[1]
        if (!token) throw ApiError.unauthorized('Authorization token must starts with bearer followed by token')

        const user = verifyAccessToken(token)

        req.user = user

        next()
    }
}


export function restrictToAuthenticatedUser() {

    return function (req, res, next) {
        if (!req.user) throw ApiError.unauthorized('Authentication required')
        return next()
    }
}