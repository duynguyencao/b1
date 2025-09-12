import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './config/database.js';
import termsRouter from './routes/terms.js';
import pricelistRouter from './routes/pricelist.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
// Allow dev access from localhost and LAN IPs (phone testing)
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/terms', termsRouter);
app.use('/api/pricelist', pricelistRouter);

// Health checks
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/health/db', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'OK', db: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'DEGRADED', db: 'unavailable', error: err.message });
  }
});

// Start server (non-blocking DB init)
const start = async () => {
  const port = process.env.PORT || 3001;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${port}`);
  });

  // Initialize DB in background; log but don't crash server
  (async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connection established successfully.');
      await sequelize.sync();
      console.log('Database synchronized successfully.');
    } catch (err) {
      console.error('Database initialization failed:', err.message);
    }
  })();
};

start();
