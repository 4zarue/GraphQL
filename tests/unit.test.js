/*
Unit tests for the JWT verification service.
Replaces the auth database lookup with a controllable mock, then checks
missing tokens, malformed tokens, tokens for nonexistent users, and valid
tokens associated with an existing user.
*/

import { describe, it, mock, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import jwt from 'jsonwebtoken'
import '../config.js'

let mockUser = null

beforeEach (() => {
    mockUser = null
})

mock.module('../databases/authdb.js', {
    exports: {
        getAuthUser: async () => mockUser
    }
})

const { verifyToken } = await import('../services/tokenService.js')
const SECRET = process.env.JWT_ACCESS_SECRET

if(!SECRET) {
    throw new Error('JWT_ACCESS_SECRET is missing')
}

describe('verifyToken', () => {
    it('return null when authorization header is missing', async () => {
        const result = await verifyToken(null)

        assert.equal(result, null)
    })

    it('return null for an invalid JWT token', async () => {
        const result = await verifyToken('Bearer invalid-token')

        assert.equal(result, null)
    })

    it('return null when the user does not exist', async () => {
        mockUser = null

        const token = jwt.sign( {username: 'testuser'}, SECRET)
        const result = await verifyToken(`Bearer ${token}`)

        assert.equal(result, null)
    })

    it('return username for a valid token and existing user', async () => {
        mockUser = {
            username: 'testuser',
            password: 'hashed-password'
        }

        const token = jwt.sign( {username: 'testuser'}, SECRET)
        const result = await verifyToken(`Bearer ${token}`)

        assert.equal(result, 'testuser')
    })
})