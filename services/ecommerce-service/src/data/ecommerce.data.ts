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

export const categories = [
  { id: 1, name: 'Electronics', slug: 'electronics', description: 'Keyboards, monitors, SSDs, and webcams.', productCount: 4, featured: true },
  { id: 2, name: 'Audio', slug: 'audio', description: 'Headphones, microphones, and studio gear.', productCount: 2, featured: true },
  { id: 3, name: 'Furniture', slug: 'furniture', description: 'Ergonomic chairs and desk lighting.', productCount: 2, featured: false },
  { id: 4, name: 'Accessories', slug: 'accessories', description: 'Docks, stands, mice, and cables.', productCount: 3, featured: true },
  { id: 5, name: 'Lifestyle', slug: 'lifestyle', description: 'Smart mugs and everyday desk essentials.', productCount: 1, featured: false },
];

export const carts = [
  { id: 1, userId: 1, status: 'active', items: [{ productId: 1, title: 'Mechanical Keyboard Pro', price: 129.99, quantity: 1, total: 129.99 }, { productId: 5, title: 'USB-C 10-in-1 Dock', price: 69.99, quantity: 2, total: 139.98 }], totalItems: 3, totalPrice: 269.97, discountedTotal: 249.97 },
  { id: 2, userId: 2, status: 'completed', items: [{ productId: 3, title: 'Noise-Canceling Headphones', price: 219.50, quantity: 1, total: 219.50 }], totalItems: 1, totalPrice: 219.50, discountedTotal: 193.16 },
  { id: 3, userId: 3, status: 'active', items: [{ productId: 4, title: 'Ergonomic Mesh Chair', price: 349.00, quantity: 1, total: 349.00 }, { productId: 9, title: 'Aluminum Laptop Stand', price: 34.50, quantity: 1, total: 34.50 }], totalItems: 2, totalPrice: 383.50, discountedTotal: 355.58 },
  { id: 4, userId: 4, status: 'abandoned', items: [{ productId: 2, title: 'UltraWide 34" Monitor', price: 499.00, quantity: 1, total: 499.00 }], totalItems: 1, totalPrice: 499.00, discountedTotal: 424.15 },
  { id: 5, userId: 6, status: 'completed', items: [{ productId: 8, title: 'Portable SSD 2TB', price: 169.99, quantity: 2, total: 339.98 }, { productId: 11, title: 'Wireless Vertical Mouse', price: 54.99, quantity: 1, total: 54.99 }], totalItems: 3, totalPrice: 394.97, discountedTotal: 331.03 },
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
