import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware to parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic health-check / root route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is running!' });
});

// Example POST route
app.post('/scan', (req, res) => {
  const data = req.body;
  res.status(201).json({ received: data });
});

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
