const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Validation middleware factory
 * @param {Joi.Schema} schema - Joi validation schema
 * @param {string} property - 'body', 'params', or 'query'
 */
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false, // Return all errors, not just first
      stripUnknown: true  // Remove unknown fields
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      logger.warn('Validation failed', { 
        endpoint: req.originalUrl,
        errors 
      });

      return ApiResponse.error(
        res,
        'Validation failed',
        400,
        errors
      );
    }

    // Replace request data with validated & sanitized value
    req[property] = value;
    next();
  };
};

module.exports = validate;