import { Router } from 'express';
import { pool } from '../db/pool.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/HttpError.js';

const router = Router();

const EXPECTED_INIT_MESSAGE = 'Database initialized successfully';
const PG_UNDEFINED_TABLE = '42P01';

router.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'API is working',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

router.get(
    '/test-db',
    asyncHandler(async (req, res) => {
        let rows;

        try {
            ({ rows } = await pool.query('SELECT message FROM test_health LIMIT 1'));
        } catch (err) {
            console.error('Database health check failed:', err);

            if (err.code === PG_UNDEFINED_TABLE) {
                throw new HttpError(503, "Table 'test_health' does not exist. Database not initialized properly.");
            }
            throw new HttpError(503, 'Database connection failed.');
        }

        if (rows[0]?.message !== EXPECTED_INIT_MESSAGE) {
            throw new HttpError(503, "Initialization row missing or incorrect in 'test_health' table.");
        }

        res.status(200).json({
            status: 'OK',
            message: 'Database connection and initialization verified',
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
        });
    })
);

export default router;
