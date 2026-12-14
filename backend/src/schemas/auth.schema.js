import { z } from 'zod';

// bcrypt silently ignores everything after 72 bytes
const MAX_PASSWORD_BYTES = 72;

export const loginSchema = z.object({
    username: z
        .string({ required_error: 'Username and password are required' })
        .trim()
        .min(1, 'Username and password are required')
        .max(50, 'Username is too long'),
    password: z
        .string({ required_error: 'Username and password are required' })
        .min(1, 'Username and password are required')
        .refine((value) => Buffer.byteLength(value) <= MAX_PASSWORD_BYTES, 'Password is too long'),
});
