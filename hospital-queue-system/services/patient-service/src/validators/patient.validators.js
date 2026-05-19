const Joi = require('joi');

/**
 * Validation schemas for patient operations
 */

const patientValidators = {
  // Validate patient registration
  registerPatient: Joi.object({
    name: Joi.string()
      .min(2)
      .max(100)
      .required()
      .messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name cannot exceed 100 characters'
      }),

    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Invalid email format',
        'string.empty': 'Email is required'
      }),

    phone: Joi.string()
      .pattern(/^\+?[1-9]\d{9,14}$/)
      .required()
      .messages({
        'string.pattern.base': 'Invalid phone number format (use +919876543210)',
        'string.empty': 'Phone number is required'
      }),

    homeAddress: Joi.string()
      .min(10)
      .max(500)
      .optional()
      .messages({
        'string.min': 'Address must be at least 10 characters',
        'string.max': 'Address cannot exceed 500 characters'
      })
  }),

  // Validate patient update
  updatePatient: Joi.object({
    name: Joi.string()
      .min(2)
      .max(100)
      .optional(),

    phone: Joi.string()
      .pattern(/^\+?[1-9]\d{9,14}$/)
      .optional(),

    homeAddress: Joi.string()
      .min(10)
      .max(500)
      .optional()
  }).min(1), // At least one field must be present

  // Validate UUID parameter
  patientId: Joi.object({
    id: Joi.string()
      .uuid()
      .required()
      .messages({
        'string.guid': 'Invalid patient ID format'
      })
  })
};

module.exports = patientValidators;