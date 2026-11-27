import { Router } from 'express';
import { comments, notifications, posts, users } from './data/social.data.js';
import {
  createSimulatedItem,
  deleteSimulatedItem,
  getDatasetStats,
  getItemById,
  getRandomItems,
  listItems,
  updateSimulatedItem,
  withSimulation,
} from './lib/queryEngine.js';

const router = Router();

// Nested social routes
router.get('/posts/:id/comments', withSimulation((req, res) => {
  const postId = Number(req.params.id);
  const items = comments.filter((c) => c.postId === postId);
  res.json({ data: items, meta: { resource: 'comments', postId, total: items.length } });
}));

router.get('/users/:id/posts', withSimulation((req, res) => {
  const userId = Number(req.params.id);
  const items = posts.filter((p) => p.userId === userId);
  res.json({ data: items, meta: { resource: 'posts', userId, total: items.length } });
}));

router.get('/users/:id/notifications', withSimulation((req, res) => {
  const userId = Number(req.params.id);
  const items = notifications.filter((n) => n.userId === userId);
  res.json({ data: items, meta: { resource: 'notifications', userId, total: items.length } });
}));

// Users
router.get('/users', withSimulation((req, res) => res.json(listItems('users', users, req.query))));
router.get('/users/random', withSimulation((req, res) => res.json(getRandomItems('users', users, req.query))));
router.get('/users/stats', withSimulation((_req, res) => res.json(getDatasetStats('users', users))));
router.get('/users/:id', withSimulation((req, res) => res.json(getItemById('users', users, req.params.id, req.query.fields))));
router.post('/users', withSimulation((req, res) => res.status(201).json(createSimulatedItem(users, req.body))));
router.put('/users/:id', withSimulation((req, res) => res.json(updateSimulatedItem('users', users, req.params.id, req.body, false))));
router.patch('/users/:id', withSimulation((req, res) => res.json(updateSimulatedItem('users', users, req.params.id, req.body, true))));
router.delete('/users/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('users', users, req.params.id))));

// Posts
router.get('/posts', withSimulation((req, res) => res.json(listItems('posts', posts, req.query))));
router.get('/posts/random', withSimulation((req, res) => res.json(getRandomItems('posts', posts, req.query))));
router.get('/posts/stats', withSimulation((_req, res) => res.json(getDatasetStats('posts', posts))));
router.get('/posts/:id', withSimulation((req, res) => res.json(getItemById('posts', posts, req.params.id, req.query.fields))));
router.post('/posts', withSimulation((req, res) => res.status(201).json(createSimulatedItem(posts, req.body))));
router.put('/posts/:id', withSimulation((req, res) => res.json(updateSimulatedItem('posts', posts, req.params.id, req.body, false))));
router.patch('/posts/:id', withSimulation((req, res) => res.json(updateSimulatedItem('posts', posts, req.params.id, req.body, true))));
router.delete('/posts/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('posts', posts, req.params.id))));

// Comments
router.get('/comments', withSimulation((req, res) => res.json(listItems('comments', comments, req.query))));
router.get('/comments/random', withSimulation((req, res) => res.json(getRandomItems('comments', comments, req.query))));
router.get('/comments/stats', withSimulation((_req, res) => res.json(getDatasetStats('comments', comments))));
router.get('/comments/:id', withSimulation((req, res) => res.json(getItemById('comments', comments, req.params.id, req.query.fields))));
router.post('/comments', withSimulation((req, res) => res.status(201).json(createSimulatedItem(comments, req.body))));
router.put('/comments/:id', withSimulation((req, res) => res.json(updateSimulatedItem('comments', comments, req.params.id, req.body, false))));
router.patch('/comments/:id', withSimulation((req, res) => res.json(updateSimulatedItem('comments', comments, req.params.id, req.body, true))));
router.delete('/comments/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('comments', comments, req.params.id))));

// Notifications
router.get('/notifications', withSimulation((req, res) => res.json(listItems('notifications', notifications, req.query))));
router.get('/notifications/random', withSimulation((req, res) => res.json(getRandomItems('notifications', notifications, req.query))));
router.get('/notifications/stats', withSimulation((_req, res) => res.json(getDatasetStats('notifications', notifications))));
router.get('/notifications/:id', withSimulation((req, res) => res.json(getItemById('notifications', notifications, req.params.id, req.query.fields))));
router.post('/notifications', withSimulation((req, res) => res.status(201).json(createSimulatedItem(notifications, req.body))));
router.put('/notifications/:id', withSimulation((req, res) => res.json(updateSimulatedItem('notifications', notifications, req.params.id, req.body, false))));
router.patch('/notifications/:id', withSimulation((req, res) => res.json(updateSimulatedItem('notifications', notifications, req.params.id, req.body, true))));
router.delete('/notifications/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('notifications', notifications, req.params.id))));

export default router;
