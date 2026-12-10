import { env } from './config/env.js';
import app from './app.js';
import { pool } from './db/pool.js';

const server = app.listen(env.port, '0.0.0.0', () => {
    console.log('------------------------------------------------------------');
    console.log(`🚀 NextGame API accessible at http://localhost:${env.port}`);
});

let isShuttingDown = false;

const shutdown = (signal, exitCode = 0) => {
    if (isShuttingDown) return;
    isShuttingDown = true;

    console.log(`🛑 ${signal} received, stopping server...`);

    // Force exit if shutdown hangs
    setTimeout(() => process.exit(1), 10_000).unref();

    server.close(async () => {
        try {
            await pool.end();
        } catch (err) {
            console.error('Error while closing the pool:', err);
            exitCode = 1;
        }
        process.exit(exitCode);
    });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
    console.error('Unhandled rejection:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err);
    shutdown('uncaughtException', 1);
});
