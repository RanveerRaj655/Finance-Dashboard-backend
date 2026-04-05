import { AppError } from '../utils/AppError.js';

export const notFound = (req, res, next) => {
  const err = new AppError(`Route not found - ${req.originalUrl}`, 404);
  next(err);
};
