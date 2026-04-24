import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';

import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import { apiRateLimit } from './middleware/rate-limit.middleware.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import authRoutes from './modules/auth/auth.routes.js';
import photoRoutes from './modules/photos/photos.routes.js';
import matchesRoutes from './modules/matches/matches.routes.js';
import healthRoutes from './modules/health/health.routes.js';

const app = express();

app.use(pinoHttp({ logger }));
app.use(helmet());
app.use(cors({ origin: env.corsOrigins, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(apiRateLimit);

app.use('/docs', swaggerUi.serve, swaggerUi.setup({
  openapi: '3.0.0',
  info: { title: 'FaceMatch API', version: '1.0.0' },
  paths: {}
}));

app.use(`${env.apiPrefix}/auth`, authRoutes);
app.use(`${env.apiPrefix}/photos`, photoRoutes);
app.use(`${env.apiPrefix}/matches`, matchesRoutes);
app.use(`${env.apiPrefix}/health`, healthRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
