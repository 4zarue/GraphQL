/*
Todo database operations.
Provides the data-access functions used by the GraphQL Todo queries and
mutations: list tasks, find one task, insert a task, update supplied fields,
and delete a task. UUIDs are generated for new records; timestamps are
populated or refreshed with MariaDB NOW().
*/

import { pool } from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

// Database operations for the MariaDB `todos` table.
export const getAllTodos = async () => {
    let conn
    try {
        conn = await pool.getConnection()
        return await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todos ORDER BY createdAt DESC'
        )
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

export const getTodoById = async (id) => {
    let conn
    try {
        conn = await pool.getConnection()
        const rows = await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todos WHERE id = ? LIMIT 1',
            [id]
        )
        return rows.length > 0 ? rows[0] : null
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

export const addTodo = async ({ title, description = null, state = 'todo', dueDate = null }) => {
    let conn
    try {
        conn = await pool.getConnection()
        const id = uuidv4()
        await conn.query(
            'INSERT INTO todos (id, title, description, state, dueDate, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
            [id, title, description, state, dueDate]
        )
        conn.release()
        conn = null
        return await getTodoById(id)
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

export const updateTodo = async ({ id, title, description, state, dueDate }) => {
    let conn
    try {
        conn = await pool.getConnection()
        const fields = []
        const values = []
        if (title !== undefined) { fields.push('title = ?'); values.push(title) }
        if (description !== undefined) { fields.push('description = ?'); values.push(description) }
        if (state !== undefined) { fields.push('state = ?'); values.push(state) }
        if (dueDate !== undefined) { fields.push('dueDate = ?'); values.push(dueDate) }
        if (fields.length === 0) return await getTodoById(id)
        fields.push('updatedAt = NOW()')
        values.push(id)
        await conn.query(`UPDATE todos SET ${fields.join(', ')} WHERE id = ?`, values)
        conn.release()
        conn = null
        return await getTodoById(id)
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

export const deleteTodo = async (id) => {
    let conn
    try {
        conn = await pool.getConnection()
        const result = await conn.query('DELETE FROM todos WHERE id = ?', [id])
        return result.affectedRows === 1
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}
