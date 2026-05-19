const patientRepository = require('../repositories/patient.repository');
const geocodingService = require('./geocoding.services');
const logger = require('../utils/logger');

/**
 * Patient Service
 * Business logic layer
 */

class PatientService {
  /**
   * Register new patient
   */
  async registerPatient(patientData) {
    // Check if email already exists
    const existingEmailPatient = await patientRepository.findByEmail(patientData.email);
    if (existingEmailPatient) {
      throw {
        statusCode: 409,
        message: 'Email already registered'
      };
    }

    // Check if phone already exists
    const existingPhonePatient = await patientRepository.findByPhone(patientData.phone);
    if (existingPhonePatient) {
      throw {
        statusCode: 409,
        message: 'Phone number already registered'
      };
    }

    // Geocode address if provided
    let coordinates = null;
    if (patientData.homeAddress) {
      coordinates = await geocodingService.geocodeIfProvided(patientData.homeAddress);
    }

    // Prepare patient data
    const dataToCreate = {
      name: patientData.name,
      email: patientData.email,
      phone: patientData.phone,
      homeAddress: patientData.homeAddress,
      latitude: coordinates?.latitude,
      longitude: coordinates?.longitude
    };

    // Create patient
    const patient = await patientRepository.create(dataToCreate);

    logger.info('Patient registered successfully', { 
      patientId: patient.id,
      hasCoordinates: !!coordinates 
    });

    return patient;
  }

  /**
   * Get patient by ID
   */
  async getPatientById(id) {
    const patient = await patientRepository.findById(id);
    
    if (!patient) {
      throw {
        statusCode: 404,
        message: 'Patient not found'
      };
    }

    return patient;
  }

  /**
   * Update patient
   */
  async updatePatient(id, updateData) {
    // Check if patient exists
    const existingPatient = await patientRepository.findById(id);
    if (!existingPatient) {
      throw {
        statusCode: 404,
        message: 'Patient not found'
      };
    }

    // If phone is being updated, check uniqueness
    if (updateData.phone && updateData.phone !== existingPatient.phone) {
      const phoneExists = await patientRepository.findByPhone(updateData.phone);
      if (phoneExists) {
        throw {
          statusCode: 409,
          message: 'Phone number already in use'
        };
      }
    }

    // If address is updated, re-geocode
    let coordinates = null;
    if (updateData.homeAddress && updateData.homeAddress !== existingPatient.homeAddress) {
      coordinates = await geocodingService.geocodeIfProvided(updateData.homeAddress);
    }

    // Prepare update data
    const dataToUpdate = {
      ...updateData,
      ...(coordinates && {
        latitude: coordinates.latitude,
        longitude: coordinates.longitude
      })
    };

    // Update patient
    const updatedPatient = await patientRepository.update(id, dataToUpdate);

    logger.info('Patient updated successfully', { patientId: id });

    return updatedPatient;
  }

  /**
   * Delete patient
   */
  async deletePatient(id) {
    // Check if patient exists
    const patient = await patientRepository.findById(id);
    if (!patient) {
      throw {
        statusCode: 404,
        message: 'Patient not found'
      };
    }

    await patientRepository.delete(id);

    logger.info('Patient deleted successfully', { patientId: id });

    return { id };
  }

  /**
   * Get all patients with pagination
   */
  async getAllPatients(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const { patients, total } = await patientRepository.findAll(skip, limit);

    return {
      patients,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }
}

module.exports = new PatientService();