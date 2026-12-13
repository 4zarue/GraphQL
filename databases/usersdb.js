/*
User database operations.
Provides functions to list users, retrieve one user by ID, and insert a
user. New user IDs are generated as UUIDs. The module returns only the
user ID and name to the GraphQL API; authentication credentials are handled
separately by authdb.js.
*/

import {pool} from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

export const getAllUsers = async () => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT id, name FROM users',
        )
        return rows.length > 0 ? rows : null
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release();
    }
}

export const getUserById = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT id, name FROM users WHERE id = ?', [id]
        )

        return rows.length > 0 ? rows[0] : null  
    } catch (error) {
        console.error('Database error:', error);
        throw error;
    } finally {
        if (conn) conn.release();
    }
};

export const addUser = async (newUser) => {
    let conn

    try {
        conn = await pool.getConnection()
        const newId = uuidv4()
        const newUserData = {
            id: newId,
            name: newUser.name
        }

        const result = await conn.query(
            'INSERT INTO users (id, name) VALUES (?, ?)',
            [newUserData.id, newUserData.name ]
        )
        if (result.affectedRows !== 1) {
            throw new Error('User insertion failed')
        }
        await conn.commit()

        return newUserData
    } catch (error) {
        console.log('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}