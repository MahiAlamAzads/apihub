import { rawCountries } from './countries.data.js';

export interface DatasetMeta {
  name: string;
  label: string;
  category: string;
  description: string;
  endpoint: string;
  count: number;
  fields: string[];
  sampleQuery: string;
}

export interface DatasetGroup {
  id: string;
  label: string;
  description: string;
  datasets: DatasetMeta[];
}

export const users = [
  { id: 1, name: 'Amina Rahman', username: 'amina_r', email: 'amina@example.dev', role: 'admin', company: 'Dhaka Cloud', city: 'Dhaka', country: 'Bangladesh', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=amina', createdAt: '2026-01-12T09:15:00Z' },
  { id: 2, name: 'Liam Chen', username: 'lchen', email: 'liam.chen@example.dev', role: 'developer', company: 'PixelForge', city: 'Singapore', country: 'Singapore', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=liam', createdAt: '2026-01-18T11:30:00Z' },
  { id: 3, name: 'Sofia Martinez', username: 'sofiam', email: 'sofia@example.dev', role: 'designer', company: 'Studio Verde', city: 'Madrid', country: 'Spain', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sofia', createdAt: '2026-02-02T14:20:00Z' },
  { id: 4, name: 'Noah Patel', username: 'npatel', email: 'noah.patel@example.dev', role: 'developer', company: 'FinStack', city: 'Bengaluru', country: 'India', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=noah', createdAt: '2026-02-10T08:45:00Z' },
  { id: 5, name: 'Elena Novak', username: 'elenan', email: 'elena@example.dev', role: 'manager', company: 'NordicOps', city: 'Stockholm', country: 'Sweden', active: false, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=elena', createdAt: '2026-02-19T16:00:00Z' },
  { id: 6, name: 'Marcus Johnson', username: 'mjohnson', email: 'marcus@example.dev', role: 'developer', company: 'ByteCraft', city: 'Austin', country: 'USA', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=marcus', createdAt: '2026-03-01T10:10:00Z' },
  { id: 7, name: 'Yuki Tanaka', username: 'yukit', email: 'yuki.tanaka@example.dev', role: 'designer', company: 'Kumo Lab', city: 'Tokyo', country: 'Japan', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=yuki', createdAt: '2026-03-08T12:05:00Z' },
  { id: 8, name: 'Tariq Hassan', username: 'tariqh', email: 'tariq@example.dev', role: 'developer', company: 'DesertTech', city: 'Dubai', country: 'UAE', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=tariq', createdAt: '2026-03-15T15:40:00Z' },
  { id: 9, name: 'Clara Dubois', username: 'clarad', email: 'clara@example.dev', role: 'admin', company: 'Lumiere AI', city: 'Paris', country: 'France', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=clara', createdAt: '2026-03-22T09:50:00Z' },
  { id: 10, name: 'Lucas Silva', username: 'lsilva', email: 'lucas.silva@example.dev', role: 'developer', company: 'RioApps', city: 'Sao Paulo', country: 'Brazil', active: false, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=lucas', createdAt: '2026-04-02T17:25:00Z' },
  { id: 11, name: 'Hannah Kim', username: 'hkim', email: 'hannah.kim@example.dev', role: 'manager', company: 'SeoulWorks', city: 'Seoul', country: 'South Korea', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=hannah', createdAt: '2026-04-11T07:30:00Z' },
  { id: 12, name: 'Oliver Weber', username: 'oweber', email: 'oliver@example.dev', role: 'developer', company: 'AlpenCode', city: 'Zurich', country: 'Switzerland', active: true, avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=oliver', createdAt: '2026-04-20T13:15:00Z' },
];

export const products = [
  { id: 1, title: 'Mechanical Keyboard Pro', description: 'Hot-swappable 75% wireless mechanical keyboard with PBT keycaps.', price: 129.99, discountPercentage: 10, rating: 4.8, stock: 42, brand: 'KeyCraft', category: 'electronics', inStock: true, thumbnail: 'https://picsum.photos/seed/keyboard/400/300' },
  { id: 2, title: 'UltraWide 34" Monitor', description: 'Curved IPS 144Hz productivity and gaming display with USB-C hub.', price: 499.00, discountPercentage: 15, rating: 4.7, stock: 14, brand: 'ViewNova', category: 'electronics', inStock: true, thumbnail: 'https://picsum.photos/seed/monitor/400/300' },
  { id: 3, title: 'Noise-Canceling Headphones', description: 'Active noise cancellation with 40-hour battery life and spatial audio.', price: 219.50, discountPercentage: 12, rating: 4.6, stock: 28, brand: 'SoundPulse', category: 'audio', inStock: true, thumbnail: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 4, title: 'Ergonomic Mesh Chair', description: 'Adjustable lumbar support, 4D armrests, and breathable mesh back.', price: 349.00, discountPercentage: 8, rating: 4.5, stock: 9, brand: 'PostureLab', category: 'furniture', inStock: true, thumbnail: 'https://picsum.photos/seed/chair/400/300' },
  { id: 5, title: 'USB-C 10-in-1 Dock', description: 'Dual 4K HDMI, 100W PD charging, Gigabit Ethernet, and SD card reader.', price: 69.99, discountPercentage: 5, rating: 4.4, stock: 65, brand: 'PortFlow', category: 'accessories', inStock: true, thumbnail: 'https://picsum.photos/seed/dock/400/300' },
  { id: 6, title: 'Minimalist Desk Lamp', description: 'Dimmable LED bar lamp with auto-brightness and warm/cool presets.', price: 45.00, discountPercentage: 0, rating: 4.3, stock: 0, brand: 'LumenDesk', category: 'furniture', inStock: false, thumbnail: 'https://picsum.photos/seed/lamp/400/300' },
  { id: 7, title: 'Studio Condenser Mic', description: 'USB-C & XLR podcast microphone with built-in pop filter.', price: 139.00, discountPercentage: 10, rating: 4.7, stock: 19, brand: 'SoundPulse', category: 'audio', inStock: true, thumbnail: 'https://picsum.photos/seed/mic/400/300' },
  { id: 8, title: 'Portable SSD 2TB', description: 'Rugged NVMe external SSD with 2000MB/s read speeds.', price: 169.99, discountPercentage: 18, rating: 4.9, stock: 31, brand: 'FlashVault', category: 'electronics', inStock: true, thumbnail: 'https://picsum.photos/seed/ssd/400/300' },
  { id: 9, title: 'Aluminum Laptop Stand', description: 'Foldable, height-adjustable laptop riser for 13" to 17" laptops.', price: 34.50, discountPercentage: 0, rating: 4.6, stock: 80, brand: 'PostureLab', category: 'accessories', inStock: true, thumbnail: 'https://picsum.photos/seed/stand/400/300' },
  { id: 10, title: 'Smart Coffee Mug', description: 'App-controlled temperature-maintaining ceramic mug (12 oz).', price: 89.00, discountPercentage: 7, rating: 4.2, stock: 16, brand: 'WarmSip', category: 'lifestyle', inStock: true, thumbnail: 'https://picsum.photos/seed/mug/400/300' },
  { id: 11, title: 'Wireless Vertical Mouse', description: 'Ergonomic 4000 DPI wireless mouse with silent clicks.', price: 54.99, discountPercentage: 5, rating: 4.4, stock: 52, brand: 'KeyCraft', category: 'accessories', inStock: true, thumbnail: 'https://picsum.photos/seed/mouse/400/300' },
  { id: 12, title: '4K Webcam Pro', description: 'Auto-framing 4K HDR webcam with dual stereo microphones.', price: 149.00, discountPercentage: 10, rating: 4.5, stock: 0, brand: 'ViewNova', category: 'electronics', inStock: false, thumbnail: 'https://picsum.photos/seed/webcam/400/300' },
];

export const posts = [
  { id: 1, title: 'Building Resilient Frontend Apps with Mock APIs', body: 'Using realistic mock endpoints early lets frontend teams ship UI flows before backend services are finalized.', userId: 1, tags: ['frontend', 'api', 'architecture'], reactions: 48, views: 1240, published: true, createdAt: '2026-05-01T10:00:00Z' },
  { id: 2, title: 'Understanding Pagination Patterns in REST', body: 'Offset pagination with page and limit is intuitive for tables, while cursor pagination shines for infinite feeds.', userId: 2, tags: ['rest', 'pagination', 'backend'], reactions: 36, views: 980, published: true, createdAt: '2026-05-03T14:30:00Z' },
  { id: 3, title: 'Design Tokens for Light and Dark Themes', body: 'Defining semantic surface and text tokens once makes dark mode effortless across components.', userId: 3, tags: ['css', 'design', 'dark-mode'], reactions: 62, views: 1850, published: true, createdAt: '2026-05-05T09:15:00Z' },
  { id: 4, title: 'Handling Loading & Error States Gracefully', body: 'Always test slow networks and 500 responses during development using simulated delay and status parameters.', userId: 4, tags: ['ux', 'react', 'testing'], reactions: 29, views: 710, published: true, createdAt: '2026-05-08T11:45:00Z' },
  { id: 5, title: 'Why API Keys Matter Even in Sandbox Environments', body: 'Issuing per-project API keys helps track usage, prevent abuse, and prepare for future rate limits.', userId: 1, tags: ['security', 'api-keys', 'auth'], reactions: 41, views: 1120, published: true, createdAt: '2026-05-10T16:20:00Z' },
  { id: 6, title: 'Draft: Optimizing Bundle Size in Vite', body: 'Code splitting route-level views keeps initial JavaScript payloads under 50KB gzipped.', userId: 6, tags: ['vite', 'performance'], reactions: 12, views: 290, published: false, createdAt: '2026-05-12T08:00:00Z' },
  { id: 7, title: 'Accessible Forms Without Third-Party Bloat', body: 'Native HTML5 validation paired with :user-invalid gives users instant, non-intrusive feedback.', userId: 7, tags: ['accessibility', 'forms', 'html'], reactions: 54, views: 1490, published: true, createdAt: '2026-05-14T13:10:00Z' },
  { id: 8, title: 'State Management in Modern React', body: 'Keep server state in dedicated fetch hooks and reserve global context for auth and theme.', userId: 8, tags: ['react', 'state', 'typescript'], reactions: 33, views: 890, published: true, createdAt: '2026-05-17T15:55:00Z' },
  { id: 9, title: 'CORS Explained for Frontend Developers', body: 'Cross-Origin Resource Sharing headers tell browsers which origins are allowed to read API responses.', userId: 9, tags: ['cors', 'web', 'http'], reactions: 77, views: 2340, published: true, createdAt: '2026-05-19T12:00:00Z' },
  { id: 10, title: 'Prototyping E-Commerce Carts in 15 Minutes', body: 'Combine /products and /carts mock endpoints to build a complete checkout flow.', userId: 12, tags: ['ecommerce', 'prototype'], reactions: 25, views: 640, published: true, createdAt: '2026-05-21T18:40:00Z' },
];

export const comments = [
  { id: 1, postId: 1, userId: 2, authorName: 'Liam Chen', body: 'Super helpful! We used mock endpoints for our hackathon project and finished in half the time.', likes: 14, createdAt: '2026-05-01T12:10:00Z' },
  { id: 2, postId: 1, userId: 4, authorName: 'Noah Patel', body: 'Simulated delay is a lifesaver for testing skeleton loaders.', likes: 9, createdAt: '2026-05-01T15:30:00Z' },
  { id: 3, postId: 2, userId: 6, authorName: 'Marcus Johnson', body: 'Returning meta.totalPages alongside data makes pagination components trivial.', likes: 11, createdAt: '2026-05-04T09:00:00Z' },
  { id: 4, postId: 3, userId: 7, authorName: 'Yuki Tanaka', body: 'light-dark() in CSS has made our stylesheets so much cleaner.', likes: 18, createdAt: '2026-05-05T14:20:00Z' },
  { id: 5, postId: 4, userId: 1, authorName: 'Amina Rahman', body: 'Testing ?status=500 caught an unhandled promise rejection in our dashboard!', likes: 22, createdAt: '2026-05-08T17:05:00Z' },
  { id: 6, postId: 5, userId: 8, authorName: 'Tariq Hassan', body: 'Clean separation between free tier and future billing plans.', likes: 7, createdAt: '2026-05-11T10:15:00Z' },
  { id: 7, postId: 7, userId: 3, authorName: 'Sofia Martinez', body: 'Love that :user-invalid waits until blur before turning inputs red.', likes: 16, createdAt: '2026-05-14T18:00:00Z' },
  { id: 8, postId: 9, userId: 12, authorName: 'Oliver Weber', body: 'Best explanation of preflight OPTIONS requests I have read.', likes: 27, createdAt: '2026-05-19T19:45:00Z' },
  { id: 9, postId: 9, userId: 11, authorName: 'Hannah Kim', body: 'Bookmarked for onboarding junior devs.', likes: 12, createdAt: '2026-05-20T08:30:00Z' },
  { id: 10, postId: 10, userId: 2, authorName: 'Liam Chen', body: 'Can confirm—built a full cart UI in 10 minutes with /products.', likes: 8, createdAt: '2026-05-22T11:20:00Z' },
];

export const carts = [
  { id: 1, userId: 1, status: 'active', items: [{ productId: 1, title: 'Mechanical Keyboard Pro', price: 129.99, quantity: 1, total: 129.99 }, { productId: 5, title: 'USB-C 10-in-1 Dock', price: 69.99, quantity: 2, total: 139.98 }], totalItems: 3, totalPrice: 269.97, discountedTotal: 249.97 },
  { id: 2, userId: 2, status: 'completed', items: [{ productId: 3, title: 'Noise-Canceling Headphones', price: 219.50, quantity: 1, total: 219.50 }], totalItems: 1, totalPrice: 219.50, discountedTotal: 193.16 },
  { id: 3, userId: 3, status: 'active', items: [{ productId: 4, title: 'Ergonomic Mesh Chair', price: 349.00, quantity: 1, total: 349.00 }, { productId: 9, title: 'Aluminum Laptop Stand', price: 34.50, quantity: 1, total: 34.50 }], totalItems: 2, totalPrice: 383.50, discountedTotal: 355.58 },
  { id: 4, userId: 4, status: 'abandoned', items: [{ productId: 2, title: 'UltraWide 34" Monitor', price: 499.00, quantity: 1, total: 499.00 }], totalItems: 1, totalPrice: 499.00, discountedTotal: 424.15 },
  { id: 5, userId: 6, status: 'completed', items: [{ productId: 8, title: 'Portable SSD 2TB', price: 169.99, quantity: 2, total: 339.98 }, { productId: 11, title: 'Wireless Vertical Mouse', price: 54.99, quantity: 1, total: 54.99 }], totalItems: 3, totalPrice: 394.97, discountedTotal: 331.03 },
];

export const todos = [
  { id: 1, todo: 'Set up APIHub free API key', completed: true, priority: 'high', userId: 1, dueDate: '2026-11-27' },
  { id: 2, todo: 'Fetch /api/v1/products in React app', completed: true, priority: 'high', userId: 2, dueDate: '2026-11-28' },
  { id: 3, todo: 'Implement pagination controls using meta.totalPages', completed: false, priority: 'medium', userId: 2, dueDate: '2026-11-29' },
  { id: 4, todo: 'Test loading spinner with ?delay=1500', completed: false, priority: 'low', userId: 3, dueDate: '2026-11-30' },
  { id: 5, todo: 'Handle 401 and 500 error states with ?status=500', completed: false, priority: 'high', userId: 4, dueDate: '2026-12-01' },
  { id: 6, todo: 'Add search bar wired to ?q= query parameter', completed: true, priority: 'medium', userId: 6, dueDate: '2026-12-02' },
  { id: 7, todo: 'Build user profile card from /api/v1/users/1', completed: true, priority: 'low', userId: 7, dueDate: '2026-12-03' },
  { id: 8, todo: 'Sort products by price descending', completed: false, priority: 'medium', userId: 8, dueDate: '2026-12-04' },
  { id: 9, todo: 'Filter completed todos with ?completed=true', completed: false, priority: 'low', userId: 9, dueDate: '2026-12-05' },
  { id: 10, todo: 'Deploy frontend prototype to Vercel', completed: false, priority: 'high', userId: 12, dueDate: '2026-12-06' },
];

export const categories = [
  { id: 1, name: 'Electronics', slug: 'electronics', description: 'Keyboards, monitors, SSDs, and webcams.', productCount: 4, featured: true },
  { id: 2, name: 'Audio', slug: 'audio', description: 'Headphones, microphones, and studio gear.', productCount: 2, featured: true },
  { id: 3, name: 'Furniture', slug: 'furniture', description: 'Ergonomic chairs and desk lighting.', productCount: 2, featured: false },
  { id: 4, name: 'Accessories', slug: 'accessories', description: 'Docks, stands, mice, and cables.', productCount: 3, featured: true },
  { id: 5, name: 'Lifestyle', slug: 'lifestyle', description: 'Smart mugs and everyday desk essentials.', productCount: 1, featured: false },
];

export const orders = [
  { id: 1, userId: 1, orderNumber: 'ORD-2026-1001', status: 'delivered', paymentMethod: 'card', total: 249.97, currency: 'USD', itemsCount: 3, shippingCity: 'Dhaka', createdAt: '2026-10-02T10:20:00Z' },
  { id: 2, userId: 2, orderNumber: 'ORD-2026-1002', status: 'shipped', paymentMethod: 'paypal', total: 193.16, currency: 'USD', itemsCount: 1, shippingCity: 'Singapore', createdAt: '2026-10-14T15:40:00Z' },
  { id: 3, userId: 3, orderNumber: 'ORD-2026-1003', status: 'processing', paymentMethod: 'card', total: 355.58, currency: 'USD', itemsCount: 2, shippingCity: 'Madrid', createdAt: '2026-11-01T08:15:00Z' },
  { id: 4, userId: 6, orderNumber: 'ORD-2026-1004', status: 'delivered', paymentMethod: 'apple_pay', total: 331.03, currency: 'USD', itemsCount: 3, shippingCity: 'Austin', createdAt: '2026-11-10T18:05:00Z' },
  { id: 5, userId: 4, orderNumber: 'ORD-2026-1005', status: 'cancelled', paymentMethod: 'card', total: 424.15, currency: 'USD', itemsCount: 1, shippingCity: 'Bengaluru', createdAt: '2026-11-18T12:30:00Z' },
];

export const reviews = [
  { id: 1, productId: 1, userId: 2, rating: 5, title: 'Best 75% keyboard for coding', comment: 'Tactile switches feel amazing and wireless latency is zero.', verifiedPurchase: true, helpfulCount: 19, createdAt: '2026-06-10T11:00:00Z' },
  { id: 2, productId: 1, userId: 6, rating: 4, title: 'Solid build quality', comment: 'Heavy aluminum frame and great PBT keycaps.', verifiedPurchase: true, helpfulCount: 8, createdAt: '2026-06-15T14:20:00Z' },
  { id: 3, productId: 2, userId: 4, rating: 5, title: 'Huge productivity boost', comment: 'Single USB-C cable charges my laptop and drives 144Hz.', verifiedPurchase: true, helpfulCount: 24, createdAt: '2026-07-02T09:45:00Z' },
  { id: 4, productId: 3, userId: 3, rating: 4, title: 'Great ANC for open offices', comment: 'Comfortable for 6+ hours of design work.', verifiedPurchase: true, helpfulCount: 11, createdAt: '2026-07-18T16:10:00Z' },
  { id: 5, productId: 8, userId: 12, rating: 5, title: 'Blazing fast backups', comment: 'Transfers 50GB video projects in under a minute.', verifiedPurchase: true, helpfulCount: 15, createdAt: '2026-08-05T13:30:00Z' },
];

export const notifications = [
  { id: 1, userId: 1, type: 'security', title: 'New API key created', message: 'Default Free Key was generated for your account.', read: true, createdAt: '2026-11-20T09:00:00Z' },
  { id: 2, userId: 1, type: 'order', title: 'Order ORD-2026-1001 delivered', message: 'Your package arrived in Dhaka.', read: false, createdAt: '2026-11-22T14:30:00Z' },
  { id: 3, userId: 2, type: 'comment', title: 'New reply on your post', message: 'Marcus Johnson commented on Understanding Pagination Patterns.', read: false, createdAt: '2026-11-24T11:15:00Z' },
  { id: 4, userId: 3, type: 'system', title: 'Scheduled maintenance complete', message: 'All mock API endpoints are operating at 100%.', read: true, createdAt: '2026-11-25T06:00:00Z' },
  { id: 5, userId: 4, type: 'billing', title: 'Free tier active', message: 'Your account is on the Free Forever plan.', read: false, createdAt: '2026-11-26T10:00:00Z' },
];

export const invoices = [
  { id: 1, userId: 1, invoiceNumber: 'INV-2026-001', amount: 0, currency: 'USD', status: 'paid', plan: 'free', issuedAt: '2026-10-01T00:00:00Z', dueAt: '2026-10-15T00:00:00Z' },
  { id: 2, userId: 2, invoiceNumber: 'INV-2026-002', amount: 29, currency: 'USD', status: 'paid', plan: 'pro', issuedAt: '2026-10-01T00:00:00Z', dueAt: '2026-10-15T00:00:00Z' },
  { id: 3, userId: 3, invoiceNumber: 'INV-2026-003', amount: 29, currency: 'USD', status: 'pending', plan: 'pro', issuedAt: '2026-11-01T00:00:00Z', dueAt: '2026-11-15T00:00:00Z' },
  { id: 4, userId: 4, invoiceNumber: 'INV-2026-004', amount: 99, currency: 'USD', status: 'overdue', plan: 'team', issuedAt: '2026-10-15T00:00:00Z', dueAt: '2026-10-30T00:00:00Z' },
  { id: 5, userId: 6, invoiceNumber: 'INV-2026-005', amount: 0, currency: 'USD', status: 'paid', plan: 'free', issuedAt: '2026-11-01T00:00:00Z', dueAt: '2026-11-15T00:00:00Z' },
];

export const transactions = [
  { id: 1, userId: 1, type: 'credit', category: 'salary', amount: 4200.00, currency: 'USD', status: 'completed', merchant: 'Dhaka Cloud Payroll', createdAt: '2026-11-01T09:00:00Z' },
  { id: 2, userId: 1, type: 'debit', category: 'software', amount: 19.00, currency: 'USD', status: 'completed', merchant: 'CloudHost', createdAt: '2026-11-03T12:15:00Z' },
  { id: 3, userId: 2, type: 'debit', category: 'hardware', amount: 129.99, currency: 'USD', status: 'completed', merchant: 'KeyCraft Store', createdAt: '2026-11-05T16:45:00Z' },
  { id: 4, userId: 3, type: 'debit', category: 'food', amount: 24.50, currency: 'USD', status: 'completed', merchant: 'Cafe Madrid', createdAt: '2026-11-07T13:20:00Z' },
  { id: 5, userId: 4, type: 'credit', category: 'refund', amount: 499.00, currency: 'USD', status: 'pending', merchant: 'ViewNova Direct', createdAt: '2026-11-19T10:10:00Z' },
  { id: 6, userId: 6, type: 'debit', category: 'cloud', amount: 64.20, currency: 'USD', status: 'completed', merchant: 'AWS', createdAt: '2026-11-21T08:00:00Z' },
];

export const jobs = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'PixelForge', location: 'Singapore', remote: true, type: 'full-time', salaryMin: 110000, salaryMax: 145000, tags: ['react', 'typescript', 'tailwind'], postedAt: '2026-11-10' },
  { id: 2, title: 'Full Stack TypeScript Developer', company: 'Dhaka Cloud', location: 'Dhaka', remote: true, type: 'full-time', salaryMin: 70000, salaryMax: 95000, tags: ['nodejs', 'postgresql', 'react'], postedAt: '2026-11-12' },
  { id: 3, title: 'Product Designer', company: 'Studio Verde', location: 'Madrid', remote: false, type: 'full-time', salaryMin: 80000, salaryMax: 105000, tags: ['figma', 'design-systems', 'a11y'], postedAt: '2026-11-15' },
  { id: 4, title: 'Backend API Engineer', company: 'FinStack', location: 'Bengaluru', remote: true, type: 'contract', salaryMin: 90000, salaryMax: 120000, tags: ['nodejs', 'sql', 'redis'], postedAt: '2026-11-18' },
  { id: 5, title: 'DevRel & Docs Engineer', company: 'ByteCraft', location: 'Austin', remote: true, type: 'part-time', salaryMin: 60000, salaryMax: 85000, tags: ['docs', 'openapi', 'sdk'], postedAt: '2026-11-20' },
];

export const events = [
  { id: 1, title: 'React & Vite Summit 2026', category: 'conference', city: 'Singapore', country: 'Singapore', online: true, price: 0, capacity: 2000, attendees: 1640, startsAt: '2026-12-10T09:00:00Z' },
  { id: 2, title: 'Postgres Performance Workshop', category: 'workshop', city: 'Zurich', country: 'Switzerland', online: false, price: 49, capacity: 80, attendees: 72, startsAt: '2026-12-14T14:00:00Z' },
  { id: 3, title: 'Dhaka JS Meetup', category: 'meetup', city: 'Dhaka', country: 'Bangladesh', online: false, price: 0, capacity: 150, attendees: 138, startsAt: '2026-12-18T17:30:00Z' },
  { id: 4, title: 'Web Accessibility Hackathon', category: 'hackathon', city: 'Tokyo', country: 'Japan', online: true, price: 0, capacity: 500, attendees: 410, startsAt: '2026-12-22T08:00:00Z' },
];

export const movies = [
  { id: 1, title: 'The Silicon Horizon', genre: 'sci-fi', releaseYear: 2025, rating: 8.6, durationMin: 138, director: 'K. Sato', language: 'English', poster: 'https://picsum.photos/seed/movie1/300/450' },
  { id: 2, title: 'Midnight Compile', genre: 'thriller', releaseYear: 2024, rating: 7.9, durationMin: 114, director: 'L. Moreau', language: 'French', poster: 'https://picsum.photos/seed/movie2/300/450' },
  { id: 3, title: 'Monsoon Echoes', genre: 'drama', releaseYear: 2026, rating: 8.4, durationMin: 126, director: 'R. Karim', language: 'Bengali', poster: 'https://picsum.photos/seed/movie3/300/450' },
  { id: 4, title: 'Orbit Zero', genre: 'sci-fi', releaseYear: 2023, rating: 8.1, durationMin: 142, director: 'E. Vance', language: 'English', poster: 'https://picsum.photos/seed/movie4/300/450' },
  { id: 5, title: 'Paper Lanterns', genre: 'animation', releaseYear: 2025, rating: 8.8, durationMin: 102, director: 'H. Miyazaki', language: 'Japanese', poster: 'https://picsum.photos/seed/movie5/300/450' },
];

export const recipes = [
  { id: 1, name: 'Spicy Chicken Biryani', cuisine: 'South Asian', difficulty: 'medium', prepTimeMin: 30, cookTimeMin: 45, calories: 640, servings: 4, rating: 4.9, tags: ['rice', 'spices', 'dinner'] },
  { id: 2, name: '15-Minute Garlic Ramen', cuisine: 'Japanese', difficulty: 'easy', prepTimeMin: 5, cookTimeMin: 10, calories: 480, servings: 2, rating: 4.7, tags: ['noodles', 'quick', 'comfort'] },
  { id: 3, name: 'Mediterranean Chickpea Bowl', cuisine: 'Mediterranean', difficulty: 'easy', prepTimeMin: 15, cookTimeMin: 0, calories: 390, servings: 2, rating: 4.6, tags: ['vegan', 'salad', 'healthy'] },
  { id: 4, name: 'Classic Margherita Pizza', cuisine: 'Italian', difficulty: 'medium', prepTimeMin: 25, cookTimeMin: 12, calories: 550, servings: 2, rating: 4.8, tags: ['baked', 'vegetarian'] },
];

export const quotes = [
  { id: 1, quote: 'Simplicity is prerequisite for reliability.', author: 'Edsger W. Dijkstra', category: 'engineering' },
  { id: 2, quote: 'Make it work, make it right, make it fast.', author: 'Kent Beck', category: 'software' },
  { id: 3, quote: 'First, solve the problem. Then, write the code.', author: 'John Johnson', category: 'programming' },
  { id: 4, quote: 'Good design is as little design as possible.', author: 'Dieter Rams', category: 'design' },
  { id: 5, quote: 'Programs must be written for people to read.', author: 'Harold Abelson', category: 'engineering' },
];

export const countries = rawCountries.map((country, index) => ({
  id: index + 1,
  ...country,
}));

export const jokes = [
  { id: 1, category: 'programming', type: 'twopart', setup: 'Why do programmers prefer dark mode?', punchline: 'Because light attracts bugs.', likes: 245, rating: 4.9, safe: true },
  { id: 2, category: 'programming', type: 'twopart', setup: 'How many programmers does it take to change a light bulb?', punchline: 'None, that is a hardware problem.', likes: 198, rating: 4.8, safe: true },
  { id: 3, category: 'programming', type: 'single', setup: 'A SQL query walks into a bar, walks up to two tables and asks: Can I join you?', punchline: 'Can I join you?', likes: 312, rating: 4.9, safe: true },
  { id: 4, category: 'programming', type: 'twopart', setup: 'Why do Java developers wear glasses?', punchline: 'Because they do not C#.', likes: 276, rating: 4.7, safe: true },
  { id: 5, category: 'programming', type: 'twopart', setup: 'What is a programmer’s favorite hangout place?', punchline: 'Foo Bar.', likes: 154, rating: 4.5, safe: true },
  { id: 6, category: 'programming', type: 'twopart', setup: 'Why was the JavaScript developer sad?', punchline: 'Because he did not Node how to Express himself.', likes: 221, rating: 4.8, safe: true },
  { id: 7, category: 'programming', type: 'twopart', setup: 'What do you call 8 hobbits?', punchline: 'A hobbyte.', likes: 189, rating: 4.6, safe: true },
  { id: 8, category: 'programming', type: 'single', setup: 'There are 10 types of people in the world: those who understand binary and those who do not.', punchline: 'Binary joke.', likes: 290, rating: 4.8, safe: true },
  { id: 9, category: 'programming', type: 'twopart', setup: 'Why did the developer go broke?', punchline: 'Because he used up all his cache.', likes: 210, rating: 4.7, safe: true },
  { id: 10, category: 'programming', type: 'twopart', setup: 'What is the object-oriented way to become wealthy?', punchline: 'Inheritance.', likes: 233, rating: 4.8, safe: true },
  { id: 11, category: 'programming', type: 'twopart', setup: 'Why did the database administrator leave his wife?', punchline: 'She had one-to-many relationships.', likes: 175, rating: 4.6, safe: true },
  { id: 12, category: 'programming', type: 'twopart', setup: 'How do you comfort a JavaScript bug?', punchline: 'You console it.', likes: 264, rating: 4.9, safe: true },
  { id: 13, category: 'programming', type: 'twopart', setup: 'Why do Python programmers live on land?', punchline: 'Because they are above C-level.', likes: 162, rating: 4.5, safe: true },
  { id: 14, category: 'programming', type: 'twopart', setup: 'What did the router say to the doctor?', punchline: 'It hurts when IP.', likes: 205, rating: 4.7, safe: true },
  { id: 15, category: 'programming', type: 'twopart', setup: 'Why did the Git branch get promoted?', punchline: 'Because it was always ahead of main.', likes: 143, rating: 4.4, safe: true },
  { id: 16, category: 'tech', type: 'twopart', setup: 'Why was the computer cold?', punchline: 'It left its Windows open.', likes: 188, rating: 4.6, safe: true },
  { id: 17, category: 'tech', type: 'twopart', setup: 'What do you call a computer that sings?', punchline: 'A-Dell.', likes: 194, rating: 4.7, safe: true },
  { id: 18, category: 'tech', type: 'twopart', setup: 'Why did the smartphone need glasses?', punchline: 'It lost all its contacts.', likes: 170, rating: 4.5, safe: true },
  { id: 19, category: 'tech', type: 'twopart', setup: 'What is a spider’s favorite job?', punchline: 'Web designer.', likes: 159, rating: 4.5, safe: true },
  { id: 20, category: 'tech', type: 'twopart', setup: 'Why did the power cord break up with the outlet?', punchline: 'There was no spark anymore.', likes: 132, rating: 4.3, safe: true },
  { id: 21, category: 'dad', type: 'twopart', setup: 'I only know 25 letters of the alphabet.', punchline: 'I do not know y.', likes: 215, rating: 4.7, safe: true },
  { id: 22, category: 'dad', type: 'twopart', setup: 'What do you call fake spaghetti?', punchline: 'An impasta.', likes: 240, rating: 4.8, safe: true },
  { id: 23, category: 'dad', type: 'twopart', setup: 'Why do skeletons stay calm?', punchline: 'Nothing gets under their skin.', likes: 167, rating: 4.5, safe: true },
  { id: 24, category: 'dad', type: 'twopart', setup: 'What do you call cheese that is not yours?', punchline: 'Nacho cheese.', likes: 252, rating: 4.8, safe: true },
  { id: 25, category: 'dad', type: 'twopart', setup: 'Why could the bicycle not stand up by itself?', punchline: 'It was two tired.', likes: 229, rating: 4.7, safe: true },
  { id: 26, category: 'dad', type: 'twopart', setup: 'How do you organize a space party?', punchline: 'You planet.', likes: 196, rating: 4.6, safe: true },
  { id: 27, category: 'dad', type: 'twopart', setup: 'What did one ocean say to the other ocean?', punchline: 'Nothing, they just waved.', likes: 184, rating: 4.6, safe: true },
  { id: 28, category: 'dad', type: 'twopart', setup: 'Why did the scarecrow win an award?', punchline: 'Because he was outstanding in his field.', likes: 268, rating: 4.9, safe: true },
  { id: 29, category: 'dad', type: 'twopart', setup: 'What do you call a bear with no teeth?', punchline: 'A gummy bear.', likes: 201, rating: 4.7, safe: true },
  { id: 30, category: 'dad', type: 'twopart', setup: 'Why did the math book look so sad?', punchline: 'Because it had too many problems.', likes: 177, rating: 4.5, safe: true },
  { id: 31, category: 'pun', type: 'twopart', setup: 'I used to play piano by ear.', punchline: 'Now I use my hands.', likes: 165, rating: 4.5, safe: true },
  { id: 32, category: 'pun', type: 'twopart', setup: 'What do you call a sleeping dinosaur?', punchline: 'A dino-snore.', likes: 190, rating: 4.6, safe: true },
  { id: 33, category: 'pun', type: 'twopart', setup: 'Why did the coffee file a police report?', punchline: 'It got mugged.', likes: 218, rating: 4.7, safe: true },
  { id: 34, category: 'pun', type: 'twopart', setup: 'What do you call a factory that makes okay products?', punchline: 'A satisfactory.', likes: 234, rating: 4.8, safe: true },
  { id: 35, category: 'pun', type: 'twopart', setup: 'Why do seagulls fly over the ocean?', punchline: 'Because if they flew over the bay, they would be bagels.', likes: 247, rating: 4.8, safe: true },
  { id: 36, category: 'pun', type: 'twopart', setup: 'What do you call a belt made of watches?', punchline: 'A waist of time.', likes: 223, rating: 4.7, safe: true },
  { id: 37, category: 'pun', type: 'twopart', setup: 'Why did the tomato turn red?', punchline: 'Because it saw the salad dressing.', likes: 158, rating: 4.4, safe: true },
  { id: 38, category: 'pun', type: 'twopart', setup: 'What kind of shoes do ninjas wear?', punchline: 'Sneakers.', likes: 186, rating: 4.6, safe: true },
  { id: 39, category: 'pun', type: 'twopart', setup: 'How does a penguin build its house?', punchline: 'Igloos it together.', likes: 199, rating: 4.7, safe: true },
  { id: 40, category: 'pun', type: 'twopart', setup: 'What do you call an alligator in a vest?', punchline: 'An investigator.', likes: 212, rating: 4.7, safe: true },
  { id: 41, category: 'science', type: 'twopart', setup: 'Why can you never trust an atom?', punchline: 'Because they make up everything.', likes: 281, rating: 4.9, safe: true },
  { id: 42, category: 'science', type: 'twopart', setup: 'What did the thermometer say to the graduated cylinder?', punchline: 'You may have graduated, but I have more degrees.', likes: 174, rating: 4.6, safe: true },
  { id: 43, category: 'science', type: 'twopart', setup: 'Why did the photon refuse to check a bag at the airport?', punchline: 'Because it was traveling light.', likes: 238, rating: 4.8, safe: true },
  { id: 44, category: 'science', type: 'twopart', setup: 'What is a physicist’s favorite food?', punchline: 'Fission chips.', likes: 169, rating: 4.5, safe: true },
  { id: 45, category: 'science', type: 'twopart', setup: 'Why did the biologist break up with the physicist?', punchline: 'There was no chemistry.', likes: 195, rating: 4.7, safe: true },
  { id: 46, category: 'general', type: 'twopart', setup: 'What do you call a snowman with a six-pack?', punchline: 'An abdominal snowman.', likes: 163, rating: 4.5, safe: true },
  { id: 47, category: 'general', type: 'twopart', setup: 'Why do bees have sticky hair?', punchline: 'Because they use honeycombs.', likes: 181, rating: 4.6, safe: true },
  { id: 48, category: 'general', type: 'twopart', setup: 'What do you call a dog that does magic tricks?', punchline: 'A labracadabrador.', likes: 227, rating: 4.8, safe: true },
  { id: 49, category: 'general', type: 'twopart', setup: 'Why do cows have hooves instead of feet?', punchline: 'Because they lactose.', likes: 204, rating: 4.7, safe: true },
  { id: 50, category: 'general', type: 'twopart', setup: 'What did the janitor say when he jumped out of the closet?', punchline: 'Supplies!', likes: 219, rating: 4.7, safe: true },
  { id: 51, category: 'programming', type: 'twopart', setup: 'Why do QA engineers walk into a bar?', punchline: 'To order 1 beer, 0 beers, 999999 beers, and -1 beers.', likes: 305, rating: 4.9, safe: true },
  { id: 52, category: 'programming', type: 'twopart', setup: 'What is a pirate’s favorite programming language?', punchline: 'R, though they also like the C.', likes: 187, rating: 4.6, safe: true },
  { id: 53, category: 'programming', type: 'twopart', setup: 'Why was the function always invited to parties?', punchline: 'Because it knew how to return a good time.', likes: 149, rating: 4.4, safe: true },
  { id: 54, category: 'programming', type: 'twopart', setup: 'Why did the CSS developer go to therapy?', punchline: 'Too many unresolved floats and flex issues.', likes: 214, rating: 4.7, safe: true },
  { id: 55, category: 'programming', type: 'twopart', setup: 'What do you call a programmer from Finland?', punchline: 'Nerdic.', likes: 156, rating: 4.5, safe: true },
  { id: 56, category: 'dad', type: 'twopart', setup: 'What do you call a fish wearing a bowtie?', punchline: 'Sofishticated.', likes: 209, rating: 4.7, safe: true },
  { id: 57, category: 'dad', type: 'twopart', setup: 'Why did the golfer bring two pairs of pants?', punchline: 'In case he got a hole in one.', likes: 192, rating: 4.6, safe: true },
  { id: 58, category: 'pun', type: 'twopart', setup: 'What do you call a sad cup of coffee?', punchline: 'Depresso.', likes: 226, rating: 4.8, safe: true },
  { id: 59, category: 'tech', type: 'twopart', setup: 'Why did the cloud stay home from work?', punchline: 'It was feeling a little under the weather.', likes: 161, rating: 4.5, safe: true },
  { id: 60, category: 'general', type: 'twopart', setup: 'What has ears but cannot hear?', punchline: 'A cornfield.', likes: 173, rating: 4.5, safe: true },
];

export const DATASETS: Record<string, Record<string, unknown>[]> = {
  users,
  products,
  posts,
  comments,
  carts,
  todos,
  categories,
  orders,
  reviews,
  notifications,
  invoices,
  transactions,
  jobs,
  events,
  movies,
  recipes,
  quotes,
  countries,
  jokes,
};

export const DATASET_CATALOG: DatasetMeta[] = [
  // E-Commerce & Retail
  { name: 'products', label: 'Products', category: 'E-Commerce & Retail', description: 'E-commerce catalog with pricing, discounts, ratings, stock, and categories.', endpoint: '/api/v1/products', count: products.length, fields: Object.keys(products[0]), sampleQuery: '/api/v1/products?category=electronics&sort=price&order=asc' },
  { name: 'categories', label: 'Categories', category: 'E-Commerce & Retail', description: 'Product/content categories with slugs and featured flags.', endpoint: '/api/v1/categories', count: categories.length, fields: Object.keys(categories[0]), sampleQuery: '/api/v1/categories?featured=true' },
  { name: 'carts', label: 'Carts', category: 'E-Commerce & Retail', description: 'Shopping carts with line items, quantities, totals, and checkout status.', endpoint: '/api/v1/carts', count: carts.length, fields: Object.keys(carts[0]), sampleQuery: '/api/v1/carts?status=active' },
  { name: 'orders', label: 'Orders', category: 'E-Commerce & Retail', description: 'E-commerce orders with payment method, shipping city, and status.', endpoint: '/api/v1/orders', count: orders.length, fields: Object.keys(orders[0]), sampleQuery: '/api/v1/orders?status=delivered' },
  { name: 'reviews', label: 'Reviews', category: 'E-Commerce & Retail', description: 'Verified product reviews with star ratings and helpful counts.', endpoint: '/api/v1/reviews', count: reviews.length, fields: Object.keys(reviews[0]), sampleQuery: '/api/v1/reviews?productId=1' },

  // Social & Content
  { name: 'users', label: 'Users', category: 'Social & Content', description: 'Developer & team profiles with roles, locations, avatars, and active status.', endpoint: '/api/v1/users', count: users.length, fields: Object.keys(users[0]), sampleQuery: '/api/v1/users?role=developer&limit=5' },
  { name: 'posts', label: 'Posts', category: 'Social & Content', description: 'Tech blog articles with tags, reactions, view counts, and publish state.', endpoint: '/api/v1/posts', count: posts.length, fields: Object.keys(posts[0]), sampleQuery: '/api/v1/posts?published=true&sort=reactions&order=desc' },
  { name: 'comments', label: 'Comments', category: 'Social & Content', description: 'Discussion comments linked to posts and users.', endpoint: '/api/v1/comments', count: comments.length, fields: Object.keys(comments[0]), sampleQuery: '/api/v1/comments?postId=1' },
  { name: 'notifications', label: 'Notifications', category: 'Social & Content', description: 'In-app user notifications with read state and type.', endpoint: '/api/v1/notifications', count: notifications.length, fields: Object.keys(notifications[0]), sampleQuery: '/api/v1/notifications?read=false' },

  // Finance & Business
  { name: 'invoices', label: 'Invoices', category: 'Finance & Business', description: 'SaaS billing invoices with plan tier, amount, and due dates.', endpoint: '/api/v1/invoices', count: invoices.length, fields: Object.keys(invoices[0]), sampleQuery: '/api/v1/invoices?status=paid' },
  { name: 'transactions', label: 'Transactions', category: 'Finance & Business', description: 'Wallet credit/debit ledger entries with merchant and category.', endpoint: '/api/v1/transactions', count: transactions.length, fields: Object.keys(transactions[0]), sampleQuery: '/api/v1/transactions?type=debit' },
  { name: 'jobs', label: 'Jobs', category: 'Finance & Business', description: 'Tech job board listings with salary ranges, remote flag, and tags.', endpoint: '/api/v1/jobs', count: jobs.length, fields: Object.keys(jobs[0]), sampleQuery: '/api/v1/jobs?remote=true' },

  // Productivity & Events
  { name: 'todos', label: 'Todos', category: 'Productivity & Events', description: 'Task items with completion state, priority levels, and due dates.', endpoint: '/api/v1/todos', count: todos.length, fields: Object.keys(todos[0]), sampleQuery: '/api/v1/todos?completed=false&priority=high' },
  { name: 'events', label: 'Events', category: 'Productivity & Events', description: 'Conferences, workshops, meetups, and hackathons with capacity.', endpoint: '/api/v1/events', count: events.length, fields: Object.keys(events[0]), sampleQuery: '/api/v1/events?online=true' },

  // Entertainment & Fun
  { name: 'jokes', label: 'Jokes', category: 'Entertainment & Fun', description: 'Large 60-joke collection across programming, tech, dad, pun, science, and general categories.', endpoint: '/api/v1/jokes', count: jokes.length, fields: Object.keys(jokes[0]), sampleQuery: '/api/v1/jokes/random?category=programming&count=3' },
  { name: 'quotes', label: 'Quotes', category: 'Entertainment & Fun', description: 'Programming and design quotes with author and category.', endpoint: '/api/v1/quotes', count: quotes.length, fields: Object.keys(quotes[0]), sampleQuery: '/api/v1/quotes/random' },
  { name: 'movies', label: 'Movies', category: 'Entertainment & Fun', description: 'Film catalog with genre, release year, rating, and poster URLs.', endpoint: '/api/v1/movies', count: movies.length, fields: Object.keys(movies[0]), sampleQuery: '/api/v1/movies?genre=sci-fi' },
  { name: 'recipes', label: 'Recipes', category: 'Entertainment & Fun', description: 'Food recipes with cuisine, prep/cook time, calories, and difficulty.', endpoint: '/api/v1/recipes', count: recipes.length, fields: Object.keys(recipes[0]), sampleQuery: '/api/v1/recipes?difficulty=easy' },

  // Reference & Geo
  { name: 'countries', label: 'Countries', category: 'Reference & Geo', description: 'Country reference data with ISO codes, dial codes, and currencies.', endpoint: '/api/v1/countries', count: countries.length, fields: Object.keys(countries[0]), sampleQuery: '/api/v1/countries?region=Asia' },
];

const GROUP_DESCRIPTIONS: Record<string, string> = {
  'E-Commerce & Retail': 'Storefronts, product catalogs, carts, orders, and customer reviews.',
  'Social & Content': 'User profiles, blog posts, threaded comments, and notifications.',
  'Finance & Business': 'SaaS invoices, wallet transactions, and tech job boards.',
  'Productivity & Events': 'Task managers, checklists, conferences, and meetups.',
  'Entertainment & Fun': 'Jokes, quotes, movies, and food recipes.',
  'Reference & Geo': 'Country codes, currencies, regions, and capitals.',
};

export const DATASET_GROUPS: DatasetGroup[] = Object.entries(GROUP_DESCRIPTIONS).map(
  ([label, description]) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    label,
    description,
    datasets: DATASET_CATALOG.filter((ds) => ds.category === label),
  })
);
