import { randomBytes, createHmac } from 'node:crypto'

import { 
    signupPayloadModel, 
    signinPayloadModel 
} from './auth.validation.js'; 

import { 
    createUser, 
    getUserById, 
    getUserByEmail
} from './auth.model.js';

import ApiError from '../../common/utils/api-error.js';
import { generateAccessToken } from '../../common/utils/jwt.utils.js';


export async function signupService(payload) {
    console.log(payload)
    const parsed = await signupPayloadModel.safeParseAsync(payload)
    if (!parsed.success) throw ApiError.badRequest('Invalid Signup payload', parsed.error.issues)

    const data = parsed.data

    const existingUser = await getUserByEmail(data.email)
    if (existingUser) throw ApiError.conflict('User already exists with this email')
    
    const salt = randomBytes(32).toString('hex')
    const hashedPassword = createHmac('sha256', salt).update(data.password).digest('hex')

    const newUser = await createUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
        salt
    })

    const newUserObject = { ...newUser }
    delete newUserObject.password
    delete newUserObject.salt

    return newUserObject
}

export async function signinService(payload) {
    const parsed = await signinPayloadModel.safeParseAsync(payload)
    if (!parsed.success) throw ApiError.badRequest('Invalid Signin payload', parsed.error.issues)
    
    const data = parsed.data

    const existingUser = await getUserByEmail(data.email)
    if (!existingUser) throw ApiError.unauthorized('Invalid Email or password')

    const salt = existingUser.salt
    const hashedPassword = createHmac('sha256', salt).update(data.password).digest('hex')

    if (existingUser.password !== hashedPassword) throw ApiError.unauthorized('Invalid Email or password')

    const accessToken = generateAccessToken({ userId: existingUser.id })
    
    const user = { ...existingUser }
    delete user.password
    delete user.salt
    

    return { user, accessToken }
}

export async function getMeService(userId) {
    const user = await getUserById(userId)
    if (!user) throw ApiError.notFound('User not found')
    return user
}

