import { pool } from '../db/pool.js';

// Includes password_hash: only for authentication, never send it to the client
export const findByUsername = async (username) => {
    const { rows } = await pool.query(
        'SELECT id, username, password_hash, is_admin, is_active FROM users WHERE username = $1',
        [username]
    );
    return rows[0] ?? null;
};

export const findById = async (id) => {
    const { rows } = await pool.query(
        'SELECT id, username, is_admin, is_active, created_at FROM users WHERE id = $1',
        [id]
    );
    return rows[0] ?? null;
};
