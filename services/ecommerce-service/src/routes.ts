import { Router } from 'express';
import { carts, categories, orders, products, reviews } from './data/ecommerce.data.js';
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

// Products
router.get('/products/:id/reviews', withSimulation((req, res) => {
  const productId = Number(req.params.id);
  const items = reviews.filter((r) => r.productId === productId);
  res.json({ data: items, meta: { resource: 'reviews', productId, total: items.length } });
}));
router.get('/products', withSimulation((req, res) => res.json(listItems('products', products, req.query))));
router.get('/products/random', withSimulation((req, res) => res.json(getRandomItems('products', products, req.query))));
router.get('/products/stats', withSimulation((_req, res) => res.json(getDatasetStats('products', products))));
router.get('/products/:id', withSimulation((req, res) => res.json(getItemById('products', products, req.params.id, req.query.fields))));
router.post('/products', withSimulation((req, res) => res.status(201).json(createSimulatedItem(products, req.body))));
router.put('/products/:id', withSimulation((req, res) => res.json(updateSimulatedItem('products', products, req.params.id, req.body, false))));
router.patch('/products/:id', withSimulation((req, res) => res.json(updateSimulatedItem('products', products, req.params.id, req.body, true))));
router.delete('/products/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('products', products, req.params.id))));

// Categories
router.get('/categories', withSimulation((req, res) => res.json(listItems('categories', categories, req.query))));
router.get('/categories/random', withSimulation((req, res) => res.json(getRandomItems('categories', categories, req.query))));
router.get('/categories/stats', withSimulation((_req, res) => res.json(getDatasetStats('categories', categories))));
router.get('/categories/:id', withSimulation((req, res) => res.json(getItemById('categories', categories, req.params.id, req.query.fields))));
router.post('/categories', withSimulation((req, res) => res.status(201).json(createSimulatedItem(categories, req.body))));
router.put('/categories/:id', withSimulation((req, res) => res.json(updateSimulatedItem('categories', categories, req.params.id, req.body, false))));
router.patch('/categories/:id', withSimulation((req, res) => res.json(updateSimulatedItem('categories', categories, req.params.id, req.body, true))));
router.delete('/categories/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('categories', categories, req.params.id))));

// Carts
router.get('/carts', withSimulation((req, res) => res.json(listItems('carts', carts, req.query))));
router.get('/carts/random', withSimulation((req, res) => res.json(getRandomItems('carts', carts, req.query))));
router.get('/carts/stats', withSimulation((_req, res) => res.json(getDatasetStats('carts', carts))));
router.get('/carts/:id', withSimulation((req, res) => res.json(getItemById('carts', carts, req.params.id, req.query.fields))));
router.post('/carts', withSimulation((req, res) => res.status(201).json(createSimulatedItem(carts, req.body))));
router.put('/carts/:id', withSimulation((req, res) => res.json(updateSimulatedItem('carts', carts, req.params.id, req.body, false))));
router.patch('/carts/:id', withSimulation((req, res) => res.json(updateSimulatedItem('carts', carts, req.params.id, req.body, true))));
router.delete('/carts/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('carts', carts, req.params.id))));

// Orders
router.get('/orders', withSimulation((req, res) => res.json(listItems('orders', orders, req.query))));
router.get('/orders/random', withSimulation((req, res) => res.json(getRandomItems('orders', orders, req.query))));
router.get('/orders/stats', withSimulation((_req, res) => res.json(getDatasetStats('orders', orders))));
router.get('/orders/:id', withSimulation((req, res) => res.json(getItemById('orders', orders, req.params.id, req.query.fields))));
router.post('/orders', withSimulation((req, res) => res.status(201).json(createSimulatedItem(orders, req.body))));
router.put('/orders/:id', withSimulation((req, res) => res.json(updateSimulatedItem('orders', orders, req.params.id, req.body, false))));
router.patch('/orders/:id', withSimulation((req, res) => res.json(updateSimulatedItem('orders', orders, req.params.id, req.body, true))));
router.delete('/orders/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('orders', orders, req.params.id))));

// Reviews
router.get('/reviews', withSimulation((req, res) => res.json(listItems('reviews', reviews, req.query))));
router.get('/reviews/random', withSimulation((req, res) => res.json(getRandomItems('reviews', reviews, req.query))));
router.get('/reviews/stats', withSimulation((_req, res) => res.json(getDatasetStats('reviews', reviews))));
router.get('/reviews/:id', withSimulation((req, res) => res.json(getItemById('reviews', reviews, req.params.id, req.query.fields))));
router.post('/reviews', withSimulation((req, res) => res.status(201).json(createSimulatedItem(reviews, req.body))));
router.put('/reviews/:id', withSimulation((req, res) => res.json(updateSimulatedItem('reviews', reviews, req.params.id, req.body, false))));
router.patch('/reviews/:id', withSimulation((req, res) => res.json(updateSimulatedItem('reviews', reviews, req.params.id, req.body, true))));
router.delete('/reviews/:id', withSimulation((req, res) => res.json(deleteSimulatedItem('reviews', reviews, req.params.id))));

export default router;
