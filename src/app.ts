import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import path from 'path';

const app = express();

// ==========================================
// 1. Core Middlewares
// ==========================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// 2. Static Assets
// ==========================================
app.use(express.static(path.join(process.cwd(), 'public')));

// Root Route - Serves Landing Page
app.get('/', (req, res) => { res.sendFile('index.html', { root: 'public' }); });

// ==========================================
// 3. Health Check Route
// ==========================================
app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'NEO API Server is running smoothly',
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// 5. 404 Handler (Undefined Routes)
// ==========================================
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  });
});

// ==========================================
// 6. Global Error Handler
// ==========================================
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

export default app;
