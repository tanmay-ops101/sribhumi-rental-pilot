import express from 'express';
import cors from 'cors';
import itemsRouter from './routes/items';
import healthRouter from './routes/health';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/items', itemsRouter);
app.use('/api/health', healthRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Sribhumi Rental Pilot API',
    version: '0.1.0',
    endpoints: {
      health: '/api/health',
      items: '/api/items',
      itemById: '/api/items/:id'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 API endpoints available at http://localhost:${PORT}/api`);
});
