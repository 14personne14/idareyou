import { HttpError } from '../utils/HttpError.js';

// Validates and sanitizes req.body with a zod schema
export const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        const message = result.error.issues.map((issue) => issue.message).join(', ');
        return next(new HttpError(400, message));
    }

    req.body = result.data;
    next();
};
