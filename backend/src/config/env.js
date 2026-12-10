import dotenv from 'dotenv';

dotenv.config();

const REQUIRED_VARS = [
    'POSTGRES_USER',
    'POSTGRES_HOST',
    'POSTGRES_DB',
    'POSTGRES_PASSWORD',
    'POSTGRES_PORT',
];

const missing = REQUIRED_VARS.filter((name) => !process.env[name]);
if (missing.length > 0) {
    console.error(`❌ Missing environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

export const env = {
    port: Number(process.env.PORT) || 5000,
    frontendUrl: process.env.FRONTEND_URL,
    corsAllowedOrigins: process.env.CORS_ALLOWED_ORIGINS,
    postgres: {
        user: process.env.POSTGRES_USER,
        host: process.env.POSTGRES_HOST,
        database: process.env.POSTGRES_DB,
        password: process.env.POSTGRES_PASSWORD,
        port: Number(process.env.POSTGRES_PORT),
    },
};
