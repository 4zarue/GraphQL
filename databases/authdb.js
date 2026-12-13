/*
Authentication database access.
getAuthUser() retrieves the username and password columns for one account
from the auth table. It uses a parameterized query and always releases the
borrowed MariaDB connection.
*/

import { pool } from './mariadb.js'

export const getAuthUser = async (username) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT username, password FROM auth WHERE username = ? LIMIT 1',
            [username]
        )

        return rows.length > 0 ? rows[0] : null

    } catch (error) {
        throw error

    } finally {
        if (conn) {
            conn.release()
        }
    }
}
