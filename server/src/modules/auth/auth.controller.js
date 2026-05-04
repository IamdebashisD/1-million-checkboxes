import { signupService, signinService, getMeService } from './auth.service.js'
import ApiResponse from '../../common/utils/api-response.js'


class AuthenticationController {
    async signup(req, res, next) {
        try {
            const user = await signupService(req.body)
            ApiResponse.created(res, 'User created succsessfully', user)
        } catch (error) {
            next(error)
        }
    }

    async signin(req, res, next) {
        try {
            const { user, accessToken } = await signinService(req.body)
            ApiResponse.ok(res, 'User signed in succsessfully', { userId: user.id, accessToken })

        } catch (error) {
            next(error)
        }
    }

    async getMe(req, res, next) {
        try {
            const user = await getMeService(req.user.userId)
            ApiResponse.ok(res, 'User profile', user)
        } catch (error) {
            next(error)
        }
    }
}

export default AuthenticationController