import { z } from 'zod';

const INVALID_ID = 'Invalid user id';

export const userIdParamSchema = z.object({
    id: z.coerce
        .number({ invalid_type_error: INVALID_ID })
        .int(INVALID_ID)
        .positive(INVALID_ID)
        .max(2_147_483_647, INVALID_ID), // PostgreSQL INTEGER limit
});

export const updateActiveSchema = z.object({
    is_active: z.boolean({
        required_error: 'is_active is required',
        invalid_type_error: 'is_active must be a boolean',
    }),
});
