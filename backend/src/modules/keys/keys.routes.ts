import { Router } from 'express';
import * as keysController from './keys.controller.js';
import { requireAuth } from '../../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', keysController.list);
router.post('/', keysController.create);
router.patch('/:id', keysController.updateStatus);
router.delete('/:id', keysController.remove);

export default router;
