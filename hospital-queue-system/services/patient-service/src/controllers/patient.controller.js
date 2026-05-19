const patientService = require('../services/patient.services');
const ApiResponse = require('../utils/response');
const logger = require('../utils/logger');

/**
 * Patient Controller
 * Handles HTTP requests and responses
 */

class PatientController {
  /**
   * POST /patients/register
   * Register new patient
   */
  async register(req, res, next) {
    try {
      const patient = await patientService.registerPatient(req.body);
      
      return ApiResponse.created(
        res,
        patient,
        'Patient registered successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /patients/:id
   * Get patient by ID
   */
  async getById(req, res, next) {
    try {
      const patient = await patientService.getPatientById(req.params.id);
      
      return ApiResponse.success(
        res,
        patient,
        'Patient retrieved successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /patients/:id
   * Update patient
   */
  async update(req, res, next) {
    try {
      const patient = await patientService.updatePatient(
        req.params.id,
        req.body
      );
      
      return ApiResponse.success(
        res,
        patient,
        'Patient updated successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /patients/:id
   * Delete patient
   */
  async delete(req, res, next) {
    try {
      await patientService.deletePatient(req.params.id);
      
      return ApiResponse.success(
        res,
        null,
        'Patient deleted successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /patients
   * Get all patients (paginated)
   */
  async getAll(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await patientService.getAllPatients(page, limit);
      
      return ApiResponse.success(
        res,
        result,
        'Patients retrieved successfully'
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PatientController();