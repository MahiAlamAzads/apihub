import { Router } from 'express';
import { jokes, movies, quotes, recipes } from './data/entertainment.data.js';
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

// Jokes
router.get('/jokes', withSimulation((req, res) => res.json(listItems('jokes', jokes, req.query))));
router.get('/jokes/random', withSimulation((req, res) => res.json(getRandomItems('jokes', jokes, req.query))));
router.get('/jokes/stats', withSimulation((_req, res) => res.json(getDatasetStats('jokes', jokes))));
router.get('/jokes/:id', withSimulation((req, res) => res.json(getItemById('jokes', jokes, req.params.id, req.query.fields))));
router.post('/jokes', withSimulation((req, res) => res.status(201).json(createSimulatedItem(jokes, req.body))));
router.put('/jokes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('jokes', jokes, req.params.id, req.body, false))));
router.patch('/jokes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('jokes', jokes, req.params.id, req.body, true))));
router.delete('/jokes/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('jokes', jokes, req.params.id))));

// Quotes
router.get('/quotes', withSimulation((req, res) => res.json(listItems('quotes', quotes, req.query))));
router.get('/quotes/random', withSimulation((req, res) => res.json(getRandomItems('quotes', quotes, req.query))));
router.get('/quotes/stats', withSimulation((_req, res) => res.json(getDatasetStats('quotes', quotes))));
router.get('/quotes/:id', withSimulation((req, res) => res.json(getItemById('quotes', quotes, req.params.id, req.query.fields))));
router.post('/quotes', withSimulation((req, res) => res.status(201).json(createSimulatedItem(quotes, req.body))));
router.put('/quotes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('quotes', quotes, req.params.id, req.body, false))));
router.patch('/quotes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('quotes', quotes, req.params.id, req.body, true))));
router.delete('/quotes/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('quotes', quotes, req.params.id))));

// Movies
router.get('/movies', withSimulation((req, res) => res.json(listItems('movies', movies, req.query))));
router.get('/movies/random', withSimulation((req, res) => res.json(getRandomItems('movies', movies, req.query))));
router.get('/movies/stats', withSimulation((_req, res) => res.json(getDatasetStats('movies', movies))));
router.get('/movies/:id', withSimulation((req, res) => res.json(getItemById('movies', movies, req.params.id, req.query.fields))));
router.post('/movies', withSimulation((req, res) => res.status(201).json(createSimulatedItem(movies, req.body))));
router.put('/movies/:id', withSimulation((req, res) => res.json(updateSimulatedItem('movies', movies, req.params.id, req.body, false))));
router.patch('/movies/:id', withSimulation((req, res) => res.json(updateSimulatedItem('movies', movies, req.params.id, req.body, true))));
router.delete('/movies/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('movies', movies, req.params.id))));

// Recipes
router.get('/recipes', withSimulation((req, res) => res.json(listItems('recipes', recipes, req.query))));
router.get('/recipes/random', withSimulation((req, res) => res.json(getRandomItems('recipes', recipes, req.query))));
router.get('/recipes/stats', withSimulation((_req, res) => res.json(getDatasetStats('recipes', recipes))));
router.get('/recipes/:id', withSimulation((req, res) => res.json(getItemById('recipes', recipes, req.params.id, req.query.fields))));
router.post('/recipes', withSimulation((req, res) => res.status(201).json(createSimulatedItem(recipes, req.body))));
router.put('/recipes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('recipes', recipes, req.params.id, req.body, false))));
router.patch('/recipes/:id', withSimulation((req, res) => res.json(updateSimulatedItem('recipes', recipes, req.params.id, req.body, true))));
router.delete('/recipes/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('recipes', recipes, req.params.id))));

export default router;
