import { Router } from 'express';
import * as challengesController from '../controllers/challenges.controller.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { challengeIdParamSchema } from '../schemas/challenges.schema.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/all', asyncHandler(challengesController.listAll));
router.get('/drawn', asyncHandler(challengesController.listDrawn));
router.post('/draw', asyncHandler(challengesController.draw));
router.get(
    '/:id',
    validate(challengeIdParamSchema, 'params'),
    asyncHandler(challengesController.getOne)
);

export default router;
