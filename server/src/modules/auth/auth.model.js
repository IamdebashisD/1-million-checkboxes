import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { usersTable } from '../../db/schema.js'


export async function createUser(payload) {
    const [newUser] = await db.insert(usersTable).values(payload).returning()
    return newUser
}

export async function getUserById(userId) {
    const [user] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, userId))

    return user ?? null
}


export async function getUserByEmail(email) {
    const [user] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email))
    
    return user ?? null
}