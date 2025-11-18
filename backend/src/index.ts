import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import convertRoutes from './routes/convert';

// Load environment variables
dotenv.config({ path: '../.env' });

// Validate required environment variables
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ERROR: ANTHROPIC_API_KEY is not set in environment variables');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    message: 'AI Image to HTML Converter API is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api', convertRoutes);

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    details: err.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║  AI Image to HTML Converter API                ║
║  Server running on http://localhost:${PORT}     ║
╚════════════════════════════════════════════════╝
  `);
  console.log('Environment:', process.env.NODE_ENV || 'development');
  console.log('API Key configured:', process.env.ANTHROPIC_API_KEY ? 'Yes ✓' : 'No ✗');
  console.log('\nAvailable endpoints:');
  console.log('  GET  /api/health  - Health check');
  console.log('  POST /api/convert - Convert image to HTML');
  console.log('  POST /api/refine  - Refine generated HTML');
  console.log('\n');
});

export default app;
