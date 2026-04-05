import { Prisma } from '@prisma/client';
import { AppError } from '../utils/AppError.js';

// Express requires exactly 4 arguments for error handling middleware
export const errorHandler = (err, req, res, next) => {
  console.error('[Error]:', err);

  // If it's our custom AppError, respond with its status and message
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Handle known Prisma Errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // P2002: Unique constraint failed
    if (err.code === 'P2002') {
      return res.status(409).json({ 
        error: `Duplicate field value entered: ${err.meta?.target}` 
      });
    }
    
    // P2025: Record to update not found
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Resource not found' });
    }
  }

  // Catch-all response for unhandled errors
  return res.status(500).json({ error: 'Internal server error' });
};
