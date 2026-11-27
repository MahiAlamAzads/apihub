import { Router } from 'express';
import { invoices, jobs, transactions } from './data/finance.data.js';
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

// Invoices
router.get('/invoices', withSimulation((req, res) => res.json(listItems('invoices', invoices, req.query))));
router.get('/invoices/random', withSimulation((req, res) => res.json(getRandomItems('invoices', invoices, req.query))));
router.get('/invoices/stats', withSimulation((_req, res) => res.json(getDatasetStats('invoices', invoices))));
router.get('/invoices/:id', withSimulation((req, res) => res.json(getItemById('invoices', invoices, req.params.id, req.query.fields))));
router.post('/invoices', withSimulation((req, res) => res.status(201).json(createSimulatedItem(invoices, req.body))));
router.put('/invoices/:id', withSimulation((req, res) => res.json(updateSimulatedItem('invoices', invoices, req.params.id, req.body, false))));
router.patch('/invoices/:id', withSimulation((req, res) => res.json(updateSimulatedItem('invoices', invoices, req.params.id, req.body, true))));
router.delete('/invoices/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('invoices', invoices, req.params.id))));

// Transactions
router.get('/transactions', withSimulation((req, res) => res.json(listItems('transactions', transactions, req.query))));
router.get('/transactions/random', withSimulation((req, res) => res.json(getRandomItems('transactions', transactions, req.query))));
router.get('/transactions/stats', withSimulation((_req, res) => res.json(getDatasetStats('transactions', transactions))));
router.get('/transactions/:id', withSimulation((req, res) => res.json(getItemById('transactions', transactions, req.params.id, req.query.fields))));
router.post('/transactions', withSimulation((req, res) => res.status(201).json(createSimulatedItem(transactions, req.body))));
router.put('/transactions/:id', withSimulation((req, res) => res.json(updateSimulatedItem('transactions', transactions, req.params.id, req.body, false))));
router.patch('/transactions/:id', withSimulation((req, res) => res.json(updateSimulatedItem('transactions', transactions, req.params.id, req.body, true))));
router.delete('/transactions/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('transactions', transactions, req.params.id))));

// Jobs
router.get('/jobs', withSimulation((req, res) => res.json(listItems('jobs', jobs, req.query))));
router.get('/jobs/random', withSimulation((req, res) => res.json(getRandomItems('jobs', jobs, req.query))));
router.get('/jobs/stats', withSimulation((_req, res) => res.json(getDatasetStats('jobs', jobs))));
router.get('/jobs/:id', withSimulation((req, res) => res.json(getItemById('jobs', jobs, req.params.id, req.query.fields))));
router.post('/jobs', withSimulation((req, res) => res.status(201).json(createSimulatedItem(jobs, req.body))));
router.put('/jobs/:id', withSimulation((req, res) => res.json(updateSimulatedItem('jobs', jobs, req.params.id, req.body, false))));
router.patch('/jobs/:id', withSimulation((req, res) => res.json(updateSimulatedItem('jobs', jobs, req.params.id, req.body, true))));
router.delete('/jobs/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('jobs', jobs, req.params.id))));

export default router;
