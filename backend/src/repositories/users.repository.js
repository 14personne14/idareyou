import { GAME_STATE_LOCK_ID, pool } from '../db/pool.js';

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
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock($1)', [GAME_STATE_LOCK_ID]);

        const { rows } = await client.query(
            `UPDATE users SET is_active = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
            [id, isActive]
        );
        const user = rows[0] ?? null;

        if (user?.is_active) {
            await client.query(
                `INSERT INTO user_draw_queue (user_id, position)
                 SELECT $1, COALESCE(MAX(position), 0) + 1
                 FROM user_draw_queue
                 ON CONFLICT (user_id) DO NOTHING`,
                [id]
            );
        } else if (user) {
            await client.query('DELETE FROM user_draw_queue WHERE user_id = $1', [id]);
        }

        await client.query('COMMIT');
        return user;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};