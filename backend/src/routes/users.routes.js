import { Router } from 'express';
import * as usersController from '../controllers/users.controller.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { userIdParamSchema, updateActiveSchema } from '../schemas/users.schema.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// Every route below requires an authenticated admin
router.use(authenticate, requireAdmin);

router.get('/', asyncHandler(usersController.list));

router.get('/:id', validate(userIdParamSchema, 'params'), asyncHandler(usersController.getOne));

router.patch(
    '/:id/active',
    validate(userIdParamSchema, 'params'),
    validate(updateActiveSchema),
    asyncHandler(usersController.updateActive)
);

export default router;