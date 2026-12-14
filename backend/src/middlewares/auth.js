import { verifyAccessToken } from '../utils/jwt.js';
import { HttpError } from '../utils/HttpError.js';

/**
 * Requires a valid "Authorization: Bearer <token>" header.
 * Adds the decoded payload to `req.user`.
 */
export const authenticate = (req, res, next) => {
    const [scheme, token] = (req.headers.authorization || '').split(' ');

    if (scheme?.toLowerCase() !== 'bearer' || !token) {
        return next(new HttpError(401, 'Access token required'));
    }

    try {
        req.user = verifyAccessToken(token);
        next();
    } catch (err) {
        const message = err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token';
        next(new HttpError(401, message));
    }
};

/**
 * Requires an authenticated admin. Must be used after `authenticate`.
 */
export const requireAdmin = (req, res, next) => {
    if (!req.user?.is_admin) {
        return next(new HttpError(403, 'Admin access required'));
    }
    next();
};
