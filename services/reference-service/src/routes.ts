import { Router } from 'express';
import { countries } from './data/reference.data.js';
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

// Countries
router.get('/countries', withSimulation((req, res) => res.json(listItems('countries', countries, req.query))));
router.get('/countries/random', withSimulation((req, res) => res.json(getRandomItems('countries', countries, req.query))));
router.get('/countries/stats', withSimulation((_req, res) => res.json(getDatasetStats('countries', countries))));
router.get('/countries/:id', withSimulation((req, res) => res.json(getItemById('countries', countries, req.params.id, req.query.fields))));
router.post('/countries', withSimulation((req, res) => res.status(201).json(createSimulatedItem(countries, req.body))));
router.put('/countries/:id', withSimulation((req, res) => res.json(updateSimulatedItem('countries', countries, req.params.id, req.body, false))));
router.patch('/countries/:id', withSimulation((req, res) => res.json(updateSimulatedItem('countries', countries, req.params.id, req.body, true))));
router.delete('/countries/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('countries', countries, req.params.id))));

export default router;
