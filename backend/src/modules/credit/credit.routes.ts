import { Router } from 'express';
import * as keysController from './credit.controller.js';
import { requireAuth } from '../../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', keysController.show);
// router.post('/', keysController.create);
// router.patch('/:id', keysController.updateStatus);
// router.delete('/:id', keysController.remove);

export default router;
