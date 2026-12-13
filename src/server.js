import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { errors } from 'celebrate';

import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import authRoutes from './routes/authRoutes.js';
import notesRoutes from './routes/notesRoutes.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

const PORT = Number(process.env.PORT ?? 3000);

// Middleware
app.use(logger);
app.use(express.json());
app.use(cors());
app.use(cookieParser());

// Routes
app.use(authRoutes);
app.use(notesRoutes);
app.use(userRoutes);
// 404 - Route not found
app.use(notFoundHandler);

// Celebrate validation errors
app.use(errors());

// 500 - Error handler
app.use(errorHandler);

// Connect to MongoDB
await connectMongoDB();

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
