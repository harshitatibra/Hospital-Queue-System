const prisma = require('../config/database');

/**
 * Patient Repository
 * Data access layer - abstracts Prisma queries
 */

class PatientRepository {
  /**
   * Create new patient
   */
  async create(data) {
    return await prisma.patient.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        homeAddress: data.homeAddress || null,
        latitude: data.latitude || null,
        longitude: data.longitude || null
      }
    });
  }

  /**
   * Find patient by ID
   */
  async findById(id) {
    return await prisma.patient.findUnique({
      where: { id }
    });
  }

  /**
   * Find patient by email
   */
  async findByEmail(email) {
    return await prisma.patient.findUnique({
      where: { email }
    });
  }

  /**
   * Find patient by phone
   */
  async findByPhone(phone) {
    return await prisma.patient.findUnique({
      where: { phone }
    });
  }

  /**
   * Update patient
   */
  async update(id, data) {
    return await prisma.patient.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.phone && { phone: data.phone }),
        ...(data.homeAddress && { homeAddress: data.homeAddress }),
        ...(data.latitude && { latitude: data.latitude }),
        ...(data.longitude && { longitude: data.longitude })
      }
    });
  }

  /**
   * Delete patient
   */
  async delete(id) {
    return await prisma.patient.delete({
      where: { id }
    });
  }

  /**
   * Get all patients (paginated)
   */
  async findAll(skip = 0, take = 10) {
    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.patient.count()
    ]);

    return { patients, total };
  }
}

module.exports = new PatientRepository();