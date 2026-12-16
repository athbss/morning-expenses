import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import logger from './utils/logger';
import expenseRoutes from './routes/expenseRoutes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { initGreenInvoiceService } from './services/greenInvoiceService';

// טעינת משתני סביבה
dotenv.config();

// אתחול Green Invoice Service
if (process.env.GREEN_INVOICE_API_KEY) {
  const config: any = {
    apiKey: process.env.GREEN_INVOICE_API_KEY,
    baseURL: process.env.GREEN_INVOICE_BASE_URL || 'https://api.greeninvoice.co.il/api/v1',
  };
  if (process.env.GREEN_INVOICE_SECRET) {
    config.secret = process.env.GREEN_INVOICE_SECRET;
  }
  initGreenInvoiceService(config);
  logger.info('Green Invoice service configured');
} else {
  logger.warn('GREEN_INVOICE_API_KEY not found in environment variables');
}

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.url}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });
  next();
});

// Health check
app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes
app.use('/api/expenses', expenseRoutes);

// 404 Handler
app.use(notFoundHandler);

// Error Handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`, {
    environment: process.env.NODE_ENV || 'development',
    port: PORT
  });
});

export default app; 