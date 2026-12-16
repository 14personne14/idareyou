import dotenv from 'dotenv';

dotenv.config();

const REQUIRED_VARS = [
    'POSTGRES_USER',
    'POSTGRES_HOST',
    'POSTGRES_DB',
    'POSTGRES_PASSWORD',
    'POSTGRES_PORT',
    'JWT_SECRET',
];

const CHALLENGE_DRAW_MODES = ['random', 'cycle'];
const challengeDrawMode = process.env.CHALLENGE_DRAW_MODE || 'random';

const missing = REQUIRED_VARS.filter((name) => !process.env[name]);
if (missing.length > 0) {
    console.error(`❌ Missing environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

if (!CHALLENGE_DRAW_MODES.includes(challengeDrawMode)) {
    console.error(`❌ CHALLENGE_DRAW_MODE must be one of: ${CHALLENGE_DRAW_MODES.join(', ')}`);
    process.exit(1);
}

if (process.env.JWT_SECRET.length < 32) {
    console.error('❌ JWT_SECRET must be at least 32 characters long.');
    process.exit(1);
}

export const env = {
    port: Number(process.env.PORT) || 5000,
    frontendUrl: process.env.FRONTEND_URL,
    corsAllowedOrigins: process.env.CORS_ALLOWED_ORIGINS,
    challengeDrawMode,
    postgres: {
        user: process.env.POSTGRES_USER,
        host: process.env.POSTGRES_HOST,
        database: process.env.POSTGRES_DB,
        password: process.env.POSTGRES_PASSWORD,
        port: Number(process.env.POSTGRES_PORT),
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    },
    bcryptRounds: 12,
};
