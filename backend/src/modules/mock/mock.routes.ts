import { Router } from 'express';
import * as mockController from './mock.controller.js';
import { requireApiKey } from '../../middleware/auth.js';

const router = Router();

router.use(requireApiKey);

// Utility & auth-mock routes
router.all('/echo', mockController.echo);
router.post('/auth/mock-login', mockController.mockLogin);

// Nested relational routes
router.get('/posts/:id/comments', mockController.postComments);
router.get('/products/:id/reviews', mockController.productReviews);
router.get('/users/:id/:subresource', mockController.userSubresource);

// Dataset helpers
router.get('/:resource/random', mockController.random);
router.get('/:resource/stats', mockController.stats);

// Generic CRUD mock routes for all 18 datasets
router.get('/:resource', mockController.list);
router.get('/:resource/:id', mockController.getById);
router.post('/:resource', mockController.create);
router.put('/:resource/:id', mockController.update);
router.patch('/:resource/:id', mockController.update);
router.delete('/:resource/:id', mockController.remove);

export default router;
