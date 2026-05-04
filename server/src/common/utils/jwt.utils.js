import JWT from 'jsonwebtoken'


export function generateAccessToken(payload) {
    return JWT.sign(payload, process.env.JWT_SECRET)
}

export function verifyAccessToken(token) {
    try {
        const payload = JWT.verify(token, process.env.JWT_SECRET)
        return payload
    } catch (error) {
        console.error("JWT verification failed:", error.message)
        return null
    }
}