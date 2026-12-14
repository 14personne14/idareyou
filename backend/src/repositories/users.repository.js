import { pool } from '../db/pool.js';

const PUBLIC_COLUMNS = 'id, username, is_active, is_admin, created_at';

// Includes password_hash: only for authentication
export const findByUsername = async (username) => {
    const { rows } = await pool.query(
        'SELECT id, username, password_hash, is_active, is_admin FROM users WHERE username = $1',
        [username]
    );
    return rows[0] ?? null;
};

export const findById = async (id) => {
    const { rows } = await pool.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
    return rows[0] ?? null;
};

export const findAll = async () => {
    const { rows } = await pool.query(`SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`);
    return rows;
};

export const updateActiveStatus = async (id, isActive) => {
    const { rows } = await pool.query(
        `UPDATE users SET is_active = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
        [id, isActive]
    );
    return rows[0] ?? null;
};