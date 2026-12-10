import { env } from './env.js';

export const getAllowedOrigins = () => {
    const origins = ['http://localhost:3000'];

    if (env.frontendUrl) {
        origins.push(env.frontendUrl);
    }

    if (env.corsAllowedOrigins) {
        origins.push(...env.corsAllowedOrigins.split(',').map((origin) => origin.trim()));
    }

    return origins;
};

export const corsOptions = {
    origin: getAllowedOrigins(),
    credentials: true,
};
