import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

// Pin the algorithm on both sign and verify to prevent algorithm-confusion attacks
const ALGORITHM = 'HS256';

export const signAccessToken = (user) =>
    jwt.sign(
        {
            id: user.id,
            username: user.username,
            is_admin: !!user.is_admin,
        },
        env.jwt.secret,
        { algorithm: ALGORITHM, expiresIn: env.jwt.expiresIn }
    );

// Throws if the token is invalid or expired
export const verifyAccessToken = (token) =>
    jwt.verify(token, env.jwt.secret, { algorithms: [ALGORITHM] });
