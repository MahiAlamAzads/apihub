import { Router } from 'express';
import { events, todos } from './data/productivity.data.js';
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

// Todos
router.get('/todos', withSimulation((req, res) => res.json(listItems('todos', todos, req.query))));
router.get('/todos/random', withSimulation((req, res) => res.json(getRandomItems('todos', todos, req.query))));
router.get('/todos/stats', withSimulation((_req, res) => res.json(getDatasetStats('todos', todos))));
router.get('/todos/:id', withSimulation((req, res) => res.json(getItemById('todos', todos, req.params.id, req.query.fields))));
router.post('/todos', withSimulation((req, res) => res.status(201).json(createSimulatedItem(todos, req.body))));
router.put('/todos/:id', withSimulation((req, res) => res.json(updateSimulatedItem('todos', todos, req.params.id, req.body, false))));
router.patch('/todos/:id', withSimulation((req, res) => res.json(updateSimulatedItem('todos', todos, req.params.id, req.body, true))));
router.delete('/todos/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('todos', todos, req.params.id))));

// Events
router.get('/events', withSimulation((req, res) => res.json(listItems('events', events, req.query))));
router.get('/events/random', withSimulation((req, res) => res.json(getRandomItems('events', events, req.query))));
router.get('/events/stats', withSimulation((_req, res) => res.json(getDatasetStats('events', events))));
router.get('/events/:id', withSimulation((req, res) => res.json(getItemById('events', events, req.params.id, req.query.fields))));
router.post('/events', withSimulation((req, res) => res.status(201).json(createSimulatedItem(events, req.body))));
router.put('/events/:id', withSimulation((req, res) => res.json(updateSimulatedItem('events', events, req.params.id, req.body, false))));
router.patch('/events/:id', withSimulation((req, res) => res.json(updateSimulatedItem('events', events, req.params.id, req.body, true))));
router.delete('/events/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('events', events, req.params.id))));

export default router;
