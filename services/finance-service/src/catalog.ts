import { invoices, jobs, transactions } from './data/finance.data.js';

export const FINANCE_CATALOG = [
  { name: 'invoices', label: 'Invoices', category: 'Finance & Business', description: 'SaaS billing invoices with plan tier, amount, and due dates.', endpoint: '/api/v1/finance/invoices', count: invoices.length, fields: Object.keys(invoices[0]), sampleQuery: '/api/v1/finance/invoices?status=paid' },
  { name: 'transactions', label: 'Transactions', category: 'Finance & Business', description: 'Wallet credit/debit ledger entries with merchant and category.', endpoint: '/api/v1/finance/transactions', count: transactions.length, fields: Object.keys(transactions[0]), sampleQuery: '/api/v1/finance/transactions?type=debit' },
  { name: 'jobs', label: 'Jobs', category: 'Finance & Business', description: 'Tech job board listings with salary ranges, remote flag, and tags.', endpoint: '/api/v1/finance/jobs', count: jobs.length, fields: Object.keys(jobs[0]), sampleQuery: '/api/v1/finance/jobs?remote=true' },
];
