const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');
const validate = require('../middleware/validation.middleware');
const patientValidators = require('../validators/patient.validators');

/**
 * Patient Routes
 * Base path: /api/patients (set in index.js)
 */

// Register new patient
router.post(
  '/register',
  validate(patientValidators.registerPatient, 'body'),
  patientController.register
);

// Get patient by ID
router.get(
  '/:id',
  validate(patientValidators.patientId, 'params'),
  patientController.getById
);

// Update patient
router.patch(
  '/:id',
  validate(patientValidators.patientId, 'params'),
  validate(patientValidators.updatePatient, 'body'),
  patientController.update
);

// Delete patient
router.delete(
  '/:id',
  validate(patientValidators.patientId, 'params'),
  patientController.delete
);

// Get all patients
router.get(
  '/',
  patientController.getAll
);

module.exports = router;