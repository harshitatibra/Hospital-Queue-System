const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');
const { Prisma } = require('@prisma/client');

/**
 * Global error handling middleware
 * Catches all unhandled errors
 */
const errorHandler = (err, req, res, next) => {
  logger.error('Unhandled error', err, {
    endpoint: req.originalUrl,
    method: req.method
  });

  // Prisma-specific errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // Unique constraint violation
    if (err.code === 'P2002') {
      const field = err.meta?.target?.[0] || 'field';
      return ApiResponse.error(
        res,
        `${field} already exists`,
        409
      );
    }

    // Record not found
    if (err.code === 'P2025') {
      return ApiResponse.error(
        res,
        'Record not found',
        404
      );
    }
  }

  // Validation errors (Joi)
  if (err.isJoi) {
    return ApiResponse.error(
      res,
      'Validation failed',
      400,
      err.details
    );
  }

  // Default server error
  return ApiResponse.error(
    res,
    process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message,
    err.statusCode || 500
  );
};

/**
 * Handle 404 routes
 */
const notFoundHandler = (req, res) => {
  ApiResponse.error(
    res,
    `Route ${req.originalUrl} not found`,
    404
  );
};

module.exports = {
  errorHandler,
  notFoundHandler
};