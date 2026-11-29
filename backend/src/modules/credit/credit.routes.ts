import { Router } from 'express';
import * as creditController from './credit.controller.js';
import { requireAuth } from '../../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', creditController.show);

export default router;
