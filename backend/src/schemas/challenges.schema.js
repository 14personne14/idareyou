import { z } from 'zod';

const INVALID_ID = 'Invalid challenge id';

export const challengeIdParamSchema = z.object({
    id: z.coerce
        .number({ invalid_type_error: INVALID_ID })
        .int(INVALID_ID)
        .positive(INVALID_ID)
        .max(2_147_483_647, INVALID_ID),
});
