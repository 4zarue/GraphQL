/*
JWT authentication helper.
verifyToken() accepts an Authorization header, requires the Bearer scheme,
verifies the JWT signature and expiry, then confirms that the username
still exists in the authentication table. It returns the username on
success and null for missing, invalid, expired, or unrecognized tokens.
*/

import jwt from 'jsonwebtoken'
import { getAuthUser } from '../databases/authdb.js'

export const verifyToken = async (authHeader) => {
    if(!authHeader || !authHeader.toLowerCase().startsWith('bearer ')) {
        return null
    }

    const token = authHeader.substring(7) // remove 'Bearer ' prefix

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_ACCESS_SECRET)

        const user = await getAuthUser(decodedToken.username)
        if(!user) {
            return null
        }

        return user.username

    } catch (err) {
        return null
    }
}