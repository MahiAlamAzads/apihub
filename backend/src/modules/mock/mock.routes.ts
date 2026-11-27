import { Router } from 'express';
import * as mockController from './mock.controller.js';
import { requireApiKey } from '../../middleware/auth.js';

const router = Router();

router.use(requireApiKey);

// Utility & auth-mock routes
router.all('/echo', mockController.echo);
router.post('/auth/mock-login', mockController.mockLogin);

export default router;
