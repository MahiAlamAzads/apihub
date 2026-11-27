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
