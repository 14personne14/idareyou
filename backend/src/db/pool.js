import pg from 'pg';
import { env } from '../config/env.js';

export const pool = new pg.Pool(env.postgres);

// Without this listener, a dropped idle connection would crash the process
pool.on('error', (err) => {
    console.error('Unexpected PostgreSQL pool error:', err);
});
