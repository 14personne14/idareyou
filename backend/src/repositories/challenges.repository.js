import { GAME_STATE_LOCK_ID, pool } from '../db/pool.js';
import { HttpError } from '../utils/HttpError.js';

const CHALLENGE_COLUMNS = 'id, description, category, rarity, special_action, created_at';

export const findAll = async () => {
    const { rows } = await pool.query(`SELECT ${CHALLENGE_COLUMNS} FROM challenges ORDER BY id`);
    return rows;
};

export const findDrawn = async () => {
    const { rows } = await pool.query(
        `SELECT ca.id AS attempt_id, ca.challenge_id, ca.user_id AS target_user_id,
                u.username AS target_username, c.description, ca.erased_description,
                c.category, c.rarity, c.special_action, ca.state, ca.attempted_at
         FROM challenge_attempts ca
         JOIN challenges c ON c.id = ca.challenge_id
         JOIN users u ON u.id = ca.user_id
         ORDER BY ca.attempted_at DESC, ca.id DESC`
    );
    return rows;
};

export const findById = async (id) => {
    const { rows } = await pool.query(
        `SELECT ${CHALLENGE_COLUMNS} FROM challenges WHERE id = $1`,
        [id]
    );
    return rows[0] ?? null;
};

export const drawChallenge = async (mode, renderDescription) => {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock($1)', [GAME_STATE_LOCK_ID]);

        const { rows: activeUsers } = await client.query(
            'SELECT id, username FROM users WHERE is_active = TRUE ORDER BY id'
        );
        if (activeUsers.length < 4) {
            throw new HttpError(400, 'At least 4 active users are required to draw a challenge');
        }

        if (mode === 'cycle') {
            await client.query(
                `DELETE FROM user_draw_queue q
                 USING users u
                 WHERE q.user_id = u.id AND u.is_active = FALSE`
            );
            await client.query(
                `WITH missing AS (
                    SELECT u.id, ROW_NUMBER() OVER (ORDER BY u.id) AS sequence
                    FROM users u
                    LEFT JOIN user_draw_queue q ON q.user_id = u.id
                    WHERE u.is_active = TRUE AND q.user_id IS NULL
                 ),
                 current_max AS (
                    SELECT COALESCE(MAX(position), 0) AS position FROM user_draw_queue
                 )
                 INSERT INTO user_draw_queue (user_id, position)
                 SELECT missing.id, current_max.position + missing.sequence
                 FROM missing CROSS JOIN current_max
                 ON CONFLICT (user_id) DO NOTHING`
            );
        }

        let targetUser;
        if (mode === 'cycle') {
            const { rows } = await client.query(
                `SELECT u.id, u.username
                 FROM user_draw_queue q
                 JOIN users u ON u.id = q.user_id
                 WHERE u.is_active = TRUE
                 ORDER BY q.position
                 LIMIT 1
                 FOR UPDATE OF q`
            );
            targetUser = rows[0];
        } else {
            const { rows } = await client.query(
                'SELECT id, username FROM users WHERE is_active = TRUE ORDER BY RANDOM() LIMIT 1'
            );
            targetUser = rows[0];
        }

        const { rows: challenges } = await client.query(
            `SELECT ${CHALLENGE_COLUMNS}
             FROM challenges c
             WHERE NOT EXISTS (
                 SELECT 1 FROM challenge_attempts ca WHERE ca.challenge_id = c.id
             )
             ORDER BY RANDOM()
             LIMIT 1`
        );
        const challenge = challenges[0];
        if (!challenge) {
            throw new HttpError(404, 'No unused challenges are available');
        }

        const erasedDescription = renderDescription(
            challenge.description,
            activeUsers.filter((user) => user.id !== targetUser.id)
        );
        const { rows: attempts } = await client.query(
            `INSERT INTO challenge_attempts (challenge_id, user_id, erased_description)
             VALUES ($1, $2, $3)
             RETURNING id, state, attempted_at`,
            [challenge.id, targetUser.id, erasedDescription]
        );

        if (mode === 'cycle') {
            await client.query(
                `UPDATE user_draw_queue
                 SET position = (SELECT COALESCE(MAX(position), 0) + 1 FROM user_draw_queue)
                 WHERE user_id = $1`,
                [targetUser.id]
            );
        }

        await client.query('COMMIT');

        return {
            challenge: {
                ...challenge,
                original_description: challenge.description,
                description: erasedDescription,
            },
            targetUser,
            attempt: attempts[0],
        };
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};
