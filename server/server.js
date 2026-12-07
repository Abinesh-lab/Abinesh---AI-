import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Trust reverse proxy headers when deployed behind Render / Vercel / Nginx
app.set('trust proxy', 1);

const normalizeOrigin = (value) => value.trim().replace(/\/+$/, '');

// Allowed CORS origins (explicit production frontend + local dev + env vars)
const defaultOrigins = [
  'https://abinesh-port.vercel.app',
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
];

const configuredOrigins = [process.env.FRONTEND_URL, process.env.CLIENT_URL]
  .filter(Boolean)
  .flatMap((entry) => entry.split(','))
  .map(normalizeOrigin)
  .filter(Boolean);

const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no Origin header (curl, server-to-server, health probes)
    if (!origin) {
      return callback(null, true);
    }

    const normalized = normalizeOrigin(origin);
    if (allowedOrigins.has(normalized)) {
      return callback(null, true);
    }

    // Return false instead of throwing an Error so disallowed origins never trigger a 500
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200,
};

// Configure CORS at the very top of the middleware stack before Helmet, parsers, or routes
// (cors middleware automatically responds to OPTIONS preflight requests with optionsSuccessStatus)
app.use(cors(corsOptions));

// Security headers (allow cross-origin API responses to Vercel frontend)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Parse JSON payloads with strict size limit
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));

// Health check route
app.get('/api/health', (_req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const dbState = dbStates[mongoose.connection.readyState] || 'unknown';

  res.status(200).json({
    success: true,
    status: 'ok',
    database: dbState,
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/contact', contactRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

const startServer = () => {
  // Listen immediately so preflight and health checks are never delayed by DB handshake
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });

  // Connect to MongoDB cleanly in the background at startup
  connectDB().catch((err) => {
    console.error(`Initial MongoDB connection failed: ${err.message}`);
    console.warn('Server will stay up; contact submissions require MongoDB connectivity.');
  });
};

startServer();
