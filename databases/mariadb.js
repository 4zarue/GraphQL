/*
MariaDB connection pool.
Creates and exports a reusable pool using DB_HOST, DB_USER, DB_PASSWORD,
and DB_NAME from the environment. Database modules borrow connections
from this pool and release them when their queries finish.
*/

import mariadb from 'mariadb'

export const pool = mariadb.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306,
    connectionLimit: 2
});