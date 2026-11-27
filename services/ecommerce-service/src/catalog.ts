import { carts, categories, orders, products, reviews } from './data/ecommerce.data.js';

export const ECOMMERCE_CATALOG = [
  { name: 'products', label: 'Products', category: 'E-Commerce & Retail', description: 'E-commerce catalog with pricing, discounts, ratings, stock, and categories.', endpoint: '/api/v1/ecommerce/products', count: products.length, fields: Object.keys(products[0]), sampleQuery: '/api/v1/ecommerce/products?category=electronics&sort=price&order=asc' },
  { name: 'categories', label: 'Categories', category: 'E-Commerce & Retail', description: 'Product/content categories with slugs and featured flags.', endpoint: '/api/v1/ecommerce/categories', count: categories.length, fields: Object.keys(categories[0]), sampleQuery: '/api/v1/ecommerce/categories?featured=true' },
  { name: 'carts', label: 'Carts', category: 'E-Commerce & Retail', description: 'Shopping carts with line items, quantities, totals, and checkout status.', endpoint: '/api/v1/ecommerce/carts', count: carts.length, fields: Object.keys(carts[0]), sampleQuery: '/api/v1/ecommerce/carts?status=active' },
  { name: 'orders', label: 'Orders', category: 'E-Commerce & Retail', description: 'E-commerce orders with payment method, shipping city, and status.', endpoint: '/api/v1/ecommerce/orders', count: orders.length, fields: Object.keys(orders[0]), sampleQuery: '/api/v1/ecommerce/orders?status=delivered' },
  { name: 'reviews', label: 'Reviews', category: 'E-Commerce & Retail', description: 'Verified product reviews with star ratings and helpful counts.', endpoint: '/api/v1/ecommerce/reviews', count: reviews.length, fields: Object.keys(reviews[0]), sampleQuery: '/api/v1/ecommerce/reviews?productId=1' },
];
