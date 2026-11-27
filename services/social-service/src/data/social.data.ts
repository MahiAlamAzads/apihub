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

export const notifications = [
  { id: 1, userId: 1, type: 'security', title: 'New API key created', message: 'Default Free Key was generated for your account.', read: true, createdAt: '2026-11-20T09:00:00Z' },
  { id: 2, userId: 1, type: 'order', title: 'Order ORD-2026-1001 delivered', message: 'Your package arrived in Dhaka.', read: false, createdAt: '2026-11-22T14:30:00Z' },
  { id: 3, userId: 2, type: 'comment', title: 'New reply on your post', message: 'Marcus Johnson commented on Understanding Pagination Patterns.', read: false, createdAt: '2026-11-24T11:15:00Z' },
  { id: 4, userId: 3, type: 'system', title: 'Scheduled maintenance complete', message: 'All mock API endpoints are operating at 100%.', read: true, createdAt: '2026-11-25T06:00:00Z' },
  { id: 5, userId: 4, type: 'billing', title: 'Free tier active', message: 'Your account is on the Free Forever plan.', read: false, createdAt: '2026-11-26T10:00:00Z' },
];
