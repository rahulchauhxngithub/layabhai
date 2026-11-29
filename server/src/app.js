import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import { env } from './config/env.js';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Safety headers (strong doors and locks)
app.use(helmet());

// Only our own frontend may talk to this server from a browser
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));

// Limit how often one visitor can knock (stops spam and simple attacks)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message: 'Too many requests, please try again later' },
  })
);

// Read JSON bodies (with a size limit) and cookies
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Log each request (who came, what they asked, how long it took)
if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);

// Last: unknown routes and errors
app.use(notFound);
app.use(errorHandler);

export default app;