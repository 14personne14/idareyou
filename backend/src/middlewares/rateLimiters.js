import rateLimit from 'express-rate-limit';

// Slows down brute-force attempts
export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    handler: (req, res) => {
        res.status(429).json({
            status: 'ERROR',
            message: 'Too many login attempts. Please try again later.',
        });
    },
});
